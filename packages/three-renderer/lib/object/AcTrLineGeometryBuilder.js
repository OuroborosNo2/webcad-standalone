import * as THREE from 'three';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { AcTrBufferGeometryUtil } from '../util';
import { AcTrPolygon } from './AcTrPolygon';
var _point = /*@__PURE__*/ new THREE.Vector3();
var _dummyDisposeMaterial = /*@__PURE__*/ new THREE.MeshBasicMaterial();
/**
 * Returns true for pattern-linetype shader materials that cannot direct-batch.
 * {@link LineMaterial} (wide lines) is allowed.
 *
 * @param material - Material resolved for the entity draw.
 * @returns `true` when the material is a non-`LineMaterial` shader and must
 *   fall back to the legacy drawable path.
 */
export function isDirectBatchRejectedMaterial(material) {
    return (material instanceof THREE.ShaderMaterial && !(material instanceof LineMaterial));
}
/**
 * Builds rebased line geometry from world-space points and a resolved material.
 *
 * Vertices are stored relative to the point-cloud bounding-box center
 * (`worldOffset`) so float32 batch buffers stay precise. Fat lines
 * (`LineMaterial`) produce `LineSegmentsGeometry`; all other materials produce
 * indexed `BufferGeometry` for `THREE.LineSegments`.
 *
 * @param points - World-space polyline vertices (at least two).
 * @param material - Resolved line material; `LineMaterial` selects fat geometry.
 * @returns Built local-space geometry, or `null` when fewer than two points
 *   are provided.
 */
export function buildLineGeometry(points, material) {
    var _a, _b, _c;
    if (points.length < 2) {
        return null;
    }
    var worldOffset = computeLocalOrigin(points);
    var maxVertexCount = points.length;
    var wcsBbox = computeWcsBboxFromPoints(points);
    if (material instanceof LineMaterial) {
        var segmentPositions = new Float32Array((maxVertexCount - 1) * 6);
        for (var i = 0, pos = 0; i < maxVertexCount - 1; i++) {
            var p1 = points[i];
            var p2 = points[i + 1];
            segmentPositions[pos++] = p1.x - worldOffset.x;
            segmentPositions[pos++] = p1.y - worldOffset.y;
            segmentPositions[pos++] = ((_a = p1.z) !== null && _a !== void 0 ? _a : 0) - worldOffset.z;
            segmentPositions[pos++] = p2.x - worldOffset.x;
            segmentPositions[pos++] = p2.y - worldOffset.y;
            segmentPositions[pos++] = ((_b = p2.z) !== null && _b !== void 0 ? _b : 0) - worldOffset.z;
        }
        var geometry_1 = new LineSegmentsGeometry();
        geometry_1.setPositions(segmentPositions);
        AcTrBufferGeometryUtil.safeComputeBoundingBox(geometry_1);
        AcTrBufferGeometryUtil.safeComputeBoundingSphere(geometry_1);
        return {
            kind: 'fat',
            geometry: geometry_1,
            worldOffset: worldOffset,
            wcsBbox: wcsBbox,
            material: material
        };
    }
    var vertices = new Float32Array(maxVertexCount * 3);
    var indices = maxVertexCount * 2 > 65535
        ? new Uint32Array(maxVertexCount * 2)
        : new Uint16Array(maxVertexCount * 2);
    for (var i = 0, pos = 0; i < maxVertexCount; i++) {
        var point = points[i];
        vertices[pos++] = point.x - worldOffset.x;
        vertices[pos++] = point.y - worldOffset.y;
        vertices[pos++] = ((_c = point.z) !== null && _c !== void 0 ? _c : 0) - worldOffset.z;
    }
    for (var i = 0, pos = 0; i < maxVertexCount - 1; i++) {
        indices[pos++] = i;
        indices[pos++] = i + 1;
    }
    var geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
    geometry.setIndex(new THREE.BufferAttribute(indices, 1));
    return {
        kind: 'basic',
        geometry: geometry,
        worldOffset: worldOffset,
        wcsBbox: wcsBbox,
        material: material
    };
}
/**
 * Builds rebased single-vertex point geometry for {@link AcTrBatchedPoint}.
 *
 * The position attribute is a single `(0,0,0)` vertex; the world location is
 * carried by `worldOffset` / `position` so batch float32 buffers stay precise.
 *
 * @param point - World-space point location.
 * @param material - Resolved point material.
 * @returns Built point geometry with a tiny WCS bbox around `point`.
 */
export function buildPointGeometry(point, material) {
    var _a, _b;
    var worldOffset = new THREE.Vector3(point.x, point.y, (_a = point.z) !== null && _a !== void 0 ? _a : 0);
    var geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0], 3));
    var epsilon = 1e-6;
    var z = (_b = point.z) !== null && _b !== void 0 ? _b : 0;
    var wcsBbox = new THREE.Box3(new THREE.Vector3(point.x - epsilon, point.y - epsilon, z - epsilon), new THREE.Vector3(point.x + epsilon, point.y + epsilon, z + epsilon));
    return {
        kind: 'point',
        geometry: geometry,
        worldOffset: worldOffset,
        wcsBbox: wcsBbox,
        material: material,
        position: point
    };
}
/**
 * Builds rebased mesh geometry from a solid or gradient hatch area.
 *
 * Patterned hatches (definition lines without gradient) return `null`.
 * A temporary {@link AcTrPolygon} is built and disposed; mesh materials from
 * the style manager are preserved by swapping dummy geometry/material first.
 *
 * @param area - Filled/hatched 2-D area in drawing coordinates.
 * @param traits - Sub-entity traits used for fill style and material lookup.
 * @param context - Render context providing the style manager.
 * @returns Built mesh geometry ready for direct batch append, or `null` when
 *   the hatch is patterned, empty, or merge/bbox computation fails.
 */
export function buildAreaGeometry(area, traits, context) {
    var _a;
    var style = traits.fillType;
    if (!style.gradient && !!((_a = style.definitionLines) === null || _a === void 0 ? void 0 : _a.length)) {
        return null;
    }
    var polygon = new AcTrPolygon(area, traits, context);
    var meshGeometries = [];
    var resolvedMaterial;
    polygon.traverse(function (object) {
        if (object instanceof THREE.Mesh && object.geometry) {
            meshGeometries.push(object.geometry.clone());
            if (!resolvedMaterial && object.material instanceof THREE.Material) {
                resolvedMaterial = object.material;
            }
        }
    });
    polygon.traverse(function (object) {
        if (object instanceof THREE.Mesh) {
            object.geometry = new THREE.BufferGeometry();
            object.material = _dummyDisposeMaterial;
        }
    });
    polygon.dispose();
    if (meshGeometries.length === 0) {
        return null;
    }
    var geometry;
    if (meshGeometries.length === 1) {
        geometry = meshGeometries[0];
    }
    else {
        var merged = mergeGeometries(meshGeometries);
        if (!merged) {
            meshGeometries.forEach(function (item) { return item.dispose(); });
            return null;
        }
        geometry = merged;
        meshGeometries.forEach(function (item) { return item.dispose(); });
    }
    var boundingBox = AcTrBufferGeometryUtil.safeComputeBoundingBox(geometry);
    if (!boundingBox || boundingBox.isEmpty()) {
        geometry.dispose();
        return null;
    }
    var wcsBbox = boundingBox.clone();
    var worldOffset = wcsBbox.getCenter(new THREE.Vector3());
    rebaseGeometryPositions(geometry, worldOffset);
    var gradientBounds = {
        minX: wcsBbox.min.x,
        minY: wcsBbox.min.y,
        maxX: wcsBbox.max.x,
        maxY: wcsBbox.max.y
    };
    var material = resolvedMaterial !== null && resolvedMaterial !== void 0 ? resolvedMaterial : context.styleManager.getFillMaterial(traits, undefined, gradientBounds);
    return {
        kind: 'mesh',
        geometry: geometry,
        worldOffset: worldOffset,
        wcsBbox: wcsBbox,
        material: material
    };
}
/**
 * Builds rebased line-segment geometry from packed vertex/index buffers.
 *
 * Filters out degenerate `(0,0)` index pairs, rebases positions to the
 * vertex-cloud bbox center, and selects fat (`lineFat`) or basic
 * (`lineBasic`) output based on whether `material` is a {@link LineMaterial}.
 *
 * @param array - Interleaved vertex attribute data (positions and optional
 *   extra components).
 * @param itemSize - Components per vertex in `array` (at least 3 for xyz).
 * @param indices - Index buffer pairing vertices into line segments.
 * @param material - Resolved line material; pattern shaders are rejected.
 * @returns Built local-space geometry, or `null` for pattern shader materials
 *   or when no valid segments / bbox remain.
 */
export function buildLineSegmentsGeometry(array, itemSize, indices, material) {
    var _a, _b, _c, _d;
    if (isDirectBatchRejectedMaterial(material)) {
        return null;
    }
    var filteredIndices = [];
    for (var i = 0; i < indices.length; i += 2) {
        var i1 = indices[i];
        var i2 = indices[i + 1];
        if (i1 === 0 && i2 === 0) {
            continue;
        }
        filteredIndices.push(i1, i2);
    }
    if (filteredIndices.length < 2) {
        return null;
    }
    var box = new THREE.Box3();
    for (var i = 0; i < array.length; i += itemSize) {
        box.expandByPoint(_point.set(array[i], array[i + 1], (_a = array[i + 2]) !== null && _a !== void 0 ? _a : 0));
    }
    if (box.isEmpty()) {
        return null;
    }
    var worldOffset = box.getCenter(new THREE.Vector3());
    var wcsBbox = box.clone();
    if (material instanceof LineMaterial) {
        var segmentCount = filteredIndices.length / 2;
        var segmentPositions = new Float32Array(segmentCount * 6);
        for (var i = 0, pos = 0; i < segmentCount; i++) {
            var i1 = filteredIndices[i * 2];
            var i2 = filteredIndices[i * 2 + 1];
            var base1 = i1 * itemSize;
            var base2 = i2 * itemSize;
            segmentPositions[pos++] = array[base1] - worldOffset.x;
            segmentPositions[pos++] = array[base1 + 1] - worldOffset.y;
            segmentPositions[pos++] = ((_b = array[base1 + 2]) !== null && _b !== void 0 ? _b : 0) - worldOffset.z;
            segmentPositions[pos++] = array[base2] - worldOffset.x;
            segmentPositions[pos++] = array[base2 + 1] - worldOffset.y;
            segmentPositions[pos++] = ((_c = array[base2 + 2]) !== null && _c !== void 0 ? _c : 0) - worldOffset.z;
        }
        var geometry_2 = new LineSegmentsGeometry();
        geometry_2.setPositions(segmentPositions);
        AcTrBufferGeometryUtil.safeComputeBoundingBox(geometry_2);
        AcTrBufferGeometryUtil.safeComputeBoundingSphere(geometry_2);
        return {
            kind: 'lineFat',
            geometry: geometry_2,
            worldOffset: worldOffset,
            wcsBbox: wcsBbox,
            material: material
        };
    }
    var rebased = new Float32Array(array.length);
    for (var i = 0; i < array.length; i += itemSize) {
        rebased[i] = array[i] - worldOffset.x;
        rebased[i + 1] = array[i + 1] - worldOffset.y;
        rebased[i + 2] = ((_d = array[i + 2]) !== null && _d !== void 0 ? _d : 0) - worldOffset.z;
    }
    var geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(rebased, itemSize));
    geometry.setIndex(new THREE.BufferAttribute(new Uint16Array(filteredIndices), 1));
    return {
        kind: 'lineBasic',
        geometry: geometry,
        worldOffset: worldOffset,
        wcsBbox: wcsBbox,
        material: material
    };
}
/**
 * Subtracts `worldOffset` from every position attribute vertex in place and
 * refreshes the geometry bounding box / sphere.
 *
 * Used after merging hatch mesh geometries so the returned buffer is local to
 * the WCS bbox center (matching other direct-batch builders).
 *
 * @param geometry - Buffer whose `position` attribute is rewritten.
 * @param worldOffset - World-space origin to subtract from each vertex.
 */
function rebaseGeometryPositions(geometry, worldOffset) {
    var position = geometry.getAttribute('position');
    if (!position) {
        return;
    }
    for (var i = 0; i < position.count; i++) {
        position.setXYZ(i, position.getX(i) - worldOffset.x, position.getY(i) - worldOffset.y, position.getZ(i) - worldOffset.z);
    }
    position.needsUpdate = true;
    AcTrBufferGeometryUtil.safeComputeBoundingBox(geometry);
    AcTrBufferGeometryUtil.safeComputeBoundingSphere(geometry);
}
/**
 * Computes the bounding-box center of a world-space point cloud.
 *
 * The center is used as `worldOffset` when storing vertices in local
 * coordinates for float32 batch precision.
 *
 * @param points - World-space points to enclose.
 * @returns Center of the axis-aligned bounding box of `points`.
 */
function computeLocalOrigin(points) {
    var _a;
    var box = new THREE.Box3();
    for (var i = 0; i < points.length; i++) {
        var p = points[i];
        box.expandByPoint(_point.set(p.x, p.y, (_a = p.z) !== null && _a !== void 0 ? _a : 0));
    }
    return box.getCenter(new THREE.Vector3());
}
/**
 * Computes the world-coordinate-system axis-aligned bounding box of a point
 * cloud.
 *
 * @param points - World-space points to enclose.
 * @returns A new {@link THREE.Box3} expanded by every point in `points`.
 */
function computeWcsBboxFromPoints(points) {
    var _a;
    var box = new THREE.Box3();
    for (var i = 0; i < points.length; i++) {
        var p = points[i];
        box.expandByPoint(_point.set(p.x, p.y, (_a = p.z) !== null && _a !== void 0 ? _a : 0));
    }
    return box;
}
//# sourceMappingURL=AcTrLineGeometryBuilder.js.map