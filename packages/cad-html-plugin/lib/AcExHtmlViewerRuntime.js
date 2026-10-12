var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
import { accmYieldForPaint, FLOAT_TOL } from '@mlightcad/data-model';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import { AcExHtmlI18n, detectAcExHtmlLocale } from './AcExHtmlI18n';
import { acExHtmlIcons } from './AcExHtmlIcons';
import { setupAcExHtmlMeasureSettings } from './AcExHtmlMeasureSettings';
import { computeLayerExtentsMap, resolveLayoutViewExtents } from './AcExLayerExtents';
import { AcExMeasureController } from './AcExMeasurement';
import { AcExOsnapIndex } from './AcExOsnap';
import { AcExOsnapMarker } from './AcExOsnapMarker';
import { acexCameraZoomUniform, createViewerLineMaterial, createViewerMeshMaterial, createViewerPointsMaterial } from './AcExPatternSnapshot';
import { decodeSnapshot } from './AcExSnapshotCodec';
import { releaseLayerGroupsGeometryCpuArrays, releaseSnapshotBatchBuffers, releaseSnapshotOsnapCatalogs, removeSnapshotElement } from './AcExViewerMemory';
/** Matches {@link AcTrBaseView} orthographic half-height in world units. */
var ACEX_CAMERA_FRUSTUM = 400;
var ACEX_CAMERA_DISTANCE = 500;
function hideLoading() {
    var loading = document.getElementById('mlcad-loading');
    if (!loading)
        return;
    loading.classList.add('mlcad-loading--done');
    loading.addEventListener('transitionend', function () { return loading.remove(); }, {
        once: true
    });
}
function showViewerError(message) {
    var loading = document.getElementById('mlcad-loading');
    if (!loading)
        return;
    loading.innerHTML = "<div style=\"padding:24px;color:#e8eaed;text-align:center;max-width:480px;line-height:1.5\">".concat(message, "</div>");
}
/** Fallback when view mode omits the footer status bar. */
function createHiddenStatusSink() {
    var el = document.createElement('div');
    el.hidden = true;
    el.setAttribute('aria-hidden', 'true');
    return el;
}
function bootstrap() {
    void accmYieldForPaint().then(startViewer);
}
function startViewer() {
    var e_1, _a, e_2, _b, e_3, _c;
    var _d, _e, _f, _g, _h, _j, _k, _l;
    var root = document.getElementById('mlcad-root');
    var snapshotEl = document.getElementById('mlcad-snapshot');
    if (!root || !snapshotEl) {
        hideLoading();
        return;
    }
    var statusEl = (_d = document.getElementById('mlcad-status-bar')) !== null && _d !== void 0 ? _d : createHiddenStatusSink();
    var payload = (_f = (_e = snapshotEl.textContent) === null || _e === void 0 ? void 0 : _e.trim()) !== null && _f !== void 0 ? _f : '';
    var snapshot;
    try {
        snapshot = decodeSnapshot(payload);
    }
    catch (error) {
        var i18n_1 = new AcExHtmlI18n(detectAcExHtmlLocale());
        i18n_1.applyToDocument();
        showViewerError(i18n_1.t('status.loadFailed', { error: String(error) }));
        return;
    }
    var viewerMode = (_g = snapshot.meta.viewerMode) !== null && _g !== void 0 ? _g : 'measure';
    var measureEnabled = viewerMode === 'measure';
    var i18n = new AcExHtmlI18n(detectAcExHtmlLocale());
    i18n.applyToDocument();
    var layout = (_h = snapshot.layouts.find(function (l) { return l.btrId === snapshot.activeLayoutBtrId; })) !== null && _h !== void 0 ? _h : snapshot.layouts[0];
    if (!layout) {
        showViewerError(i18n.t('status.noLayout'));
        return;
    }
    var layerVisible = new Map(snapshot.layers.map(function (layer) { return [layer.name, layer.visible]; }));
    var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    root.insertBefore(renderer.domElement, root.firstChild);
    var scene = new THREE.Scene();
    scene.background = new THREE.Color(snapshot.meta.background);
    var getCanvasSize = function () { return ({
        width: root.clientWidth || window.innerWidth,
        height: root.clientHeight || window.innerHeight
    }); };
    var _m = getCanvasSize(), initialWidth = _m.width, initialHeight = _m.height;
    var camera = new THREE.OrthographicCamera(-initialWidth / 2, initialWidth / 2, initialHeight / 2, -initialHeight / 2, 0.1, 1000);
    camera.position.set(0, 0, ACEX_CAMERA_DISTANCE);
    camera.up.set(0, 1, 0);
    camera.updateProjectionMatrix();
    var controls = createOrbitControls(camera, renderer.domElement);
    var layerGroups = new Map();
    var wideLineMaterials = [];
    var wideLineResolution = new THREE.Vector2(initialWidth, initialHeight);
    var getLayerGroup = function (layerName) {
        var group = layerGroups.get(layerName);
        if (!group) {
            group = new THREE.Group();
            group.name = layerName;
            group.visible = layerVisible.get(layerName) !== false;
            layerGroups.set(layerName, group);
            scene.add(group);
        }
        return group;
    };
    try {
        for (var _o = __values(layout.lineBatches), _p = _o.next(); !_p.done; _p = _o.next()) {
            var batch = _p.value;
            var object = createLineObject(batch, wideLineMaterials, wideLineResolution);
            if (object)
                getLayerGroup(batch.layer).add(object);
        }
    }
    catch (e_1_1) { e_1 = { error: e_1_1 }; }
    finally {
        try {
            if (_p && !_p.done && (_a = _o.return)) _a.call(_o);
        }
        finally { if (e_1) throw e_1.error; }
    }
    try {
        for (var _q = __values(layout.meshBatches), _r = _q.next(); !_r.done; _r = _q.next()) {
            var batch = _r.value;
            var object = batch.points
                ? createPointObject(batch)
                : createMeshObject(batch);
            if (object)
                getLayerGroup(batch.layer).add(object);
        }
    }
    catch (e_2_1) { e_2 = { error: e_2_1 }; }
    finally {
        try {
            if (_r && !_r.done && (_b = _q.return)) _b.call(_q);
        }
        finally { if (e_2) throw e_2.error; }
    }
    var layerExtents = computeLayerExtentsMap(layout.lineBatches, layout.meshBatches);
    var layoutExtents = resolveLayoutViewExtents(layout, (_j = snapshot.meta.viewExtents) !== null && _j !== void 0 ? _j : snapshot.meta.extents);
    var osnapIndex = null;
    var osnapMarker = null;
    var osnapThresholdWcs = 0;
    var snapCacheKey = 0;
    var recomputeOsnapThresholdWcs = function () {
        if (!measureEnabled)
            return;
        var a = screenToWcs(0, 0);
        var b = screenToWcs(osnapHitRadiusPx, 0);
        osnapThresholdWcs = Math.abs(b.x - a.x);
    };
    var bumpSnapCacheKey = function () {
        snapCacheKey++;
    };
    if (measureEnabled) {
        osnapIndex = new AcExOsnapIndex();
        osnapMarker = new AcExOsnapMarker(root);
        osnapIndex.rebuild(layout);
        try {
            for (var _s = __values(snapshot.layers), _t = _s.next(); !_t.done; _t = _s.next()) {
                var layer = _t.value;
                if (!layer.visible) {
                    osnapIndex.setLayerHidden(layer.name, true);
                }
            }
        }
        catch (e_3_1) { e_3 = { error: e_3_1 }; }
        finally {
            try {
                if (_t && !_t.done && (_c = _s.return)) _c.call(_s);
            }
            finally { if (e_3) throw e_3.error; }
        }
        releaseSnapshotOsnapCatalogs(snapshot);
    }
    removeSnapshotElement(snapshotEl);
    var updateCameraFrustum = function (width, height) {
        var size = getCanvasSize();
        var w = width !== null && width !== void 0 ? width : size.width;
        var h = height !== null && height !== void 0 ? height : size.height;
        var aspect = w / h;
        camera.left = -aspect * ACEX_CAMERA_FRUSTUM;
        camera.right = aspect * ACEX_CAMERA_FRUSTUM;
        camera.top = ACEX_CAMERA_FRUSTUM;
        camera.bottom = -ACEX_CAMERA_FRUSTUM;
        camera.updateProjectionMatrix();
        acexCameraZoomUniform.value = camera.zoom;
        controls.update();
    };
    var flyTo = function (centerX, centerY, zoom) {
        var target = new THREE.Vector3(centerX, centerY, 0);
        camera.position.set(centerX, centerY, ACEX_CAMERA_DISTANCE);
        camera.lookAt(target);
        camera.setRotationFromEuler(new THREE.Euler(0, 0, 0));
        controls.target.copy(target);
        if (zoom != null)
            camera.zoom = zoom;
        camera.updateProjectionMatrix();
        acexCameraZoomUniform.value = camera.zoom;
        controls.update();
        recomputeOsnapThresholdWcs();
        bumpSnapCacheKey();
    };
    var resize = function () {
        var e_4, _a;
        var _b = getCanvasSize(), width = _b.width, height = _b.height;
        renderer.setSize(width, height);
        wideLineResolution.set(width, height);
        try {
            for (var wideLineMaterials_1 = __values(wideLineMaterials), wideLineMaterials_1_1 = wideLineMaterials_1.next(); !wideLineMaterials_1_1.done; wideLineMaterials_1_1 = wideLineMaterials_1.next()) {
                var material = wideLineMaterials_1_1.value;
                material.resolution.copy(wideLineResolution);
            }
        }
        catch (e_4_1) { e_4 = { error: e_4_1 }; }
        finally {
            try {
                if (wideLineMaterials_1_1 && !wideLineMaterials_1_1.done && (_a = wideLineMaterials_1.return)) _a.call(wideLineMaterials_1);
            }
            finally { if (e_4) throw e_4.error; }
        }
        updateCameraFrustum(width, height);
    };
    var zoomToExtents = function (extents) {
        var _a = getCanvasSize(), width = _a.width, height = _a.height;
        var spanX = Math.max(extents.maxX - extents.minX, FLOAT_TOL);
        var spanY = Math.max(extents.maxY - extents.minY, FLOAT_TOL);
        var centerX = (extents.minX + extents.maxX) / 2;
        var centerY = (extents.minY + extents.maxY) / 2;
        var zoom = Math.min(width / spanX, height / spanY) * 0.9;
        flyTo(centerX, centerY, zoom);
        render();
    };
    var fit = function () {
        // Initial open and toolbar "Zoom extents" both use batch-derived layout bounds.
        zoomToExtents(layoutExtents);
    };
    var readyStatus = (_k = snapshot.meta.title) !== null && _k !== void 0 ? _k : i18n.t('status.ready');
    var screenToWcs = function (clientX, clientY) {
        var rect = renderer.domElement.getBoundingClientRect();
        var ndc = new THREE.Vector3(((clientX - rect.left) / rect.width) * 2 - 1, -(((clientY - rect.top) / rect.height) * 2 - 1), 0);
        var wcs = ndc.unproject(camera);
        return new THREE.Vector2(wcs.x, wcs.y);
    };
    var wcsToScreen = function (wcs) {
        var rect = renderer.domElement.getBoundingClientRect();
        var ndc = new THREE.Vector3(wcs.x, wcs.y, 0).project(camera);
        return {
            x: rect.left + ((ndc.x + 1) / 2) * rect.width,
            y: rect.top + ((1 - ndc.y) / 2) * rect.height
        };
    };
    var formatLength = function (value) {
        var prec = snapshot.meta.units.luprec;
        return "".concat(value.toFixed(prec));
    };
    var formatAngle = function (valueDeg) {
        var prec = snapshot.meta.units.auprec;
        return "".concat(valueDeg.toFixed(prec), "\u00B0");
    };
    var osnapHitRadiusPx = 20;
    if (measureEnabled) {
        recomputeOsnapThresholdWcs();
    }
    var resolveMeasurePoint = function (clientX, clientY) {
        var raw = screenToWcs(clientX, clientY);
        if (!osnapIndex) {
            return { point: raw, snap: null };
        }
        var snap = osnapIndex.findSnap(raw.x, raw.y, osnapThresholdWcs);
        var point = snap ? new THREE.Vector2(snap.x, snap.y) : raw;
        return { point: point, snap: snap !== null && snap !== void 0 ? snap : null };
    };
    var measure = null;
    var measureSettingsRef = { current: null };
    var render = function () {
        measure === null || measure === void 0 ? void 0 : measure.syncOverlays();
        renderer.render(scene, camera);
    };
    if (measureEnabled) {
        measure = new AcExMeasureController({
            root: root,
            scene: scene,
            i18n: i18n,
            statusEl: statusEl,
            getReadyStatus: function () { return readyStatus; },
            onOsnapMarker: function (snap, screen) {
                if (snap && screen) {
                    osnapMarker === null || osnapMarker === void 0 ? void 0 : osnapMarker.show(screen.x, screen.y, snap.mode);
                }
                else {
                    osnapMarker === null || osnapMarker === void 0 ? void 0 : osnapMarker.hide();
                }
            },
            getTrackingOptions: function () { var _a, _b; return (_b = (_a = measureSettingsRef.current) === null || _a === void 0 ? void 0 : _a.getTrackingOptions()) !== null && _b !== void 0 ? _b : null; },
            onActiveChange: function (active) {
                setOrbitLeftButtonPan(controls, !active);
            },
            view: {
                screenToWcs: screenToWcs,
                wcsToScreen: wcsToScreen,
                render: render,
                getSnapCacheKey: function () { return snapCacheKey; },
                resolvePoint: resolveMeasurePoint,
                formatLength: formatLength,
                formatAngle: formatAngle
            }
        });
        measureSettingsRef.current = setupAcExHtmlMeasureSettings({
            i18n: i18n,
            measure: measure,
            angbase: snapshot.meta.units.angbase,
            angdir: snapshot.meta.units.angdir
        });
    }
    var toolbarCollapse = setupToolbarCollapse(i18n);
    var layerPanel = setupLayerPanel({
        snapshot: snapshot,
        layerVisible: layerVisible,
        layerGroups: layerGroups,
        layerExtents: layerExtents,
        statusEl: statusEl,
        i18n: i18n,
        render: render,
        zoomToExtents: zoomToExtents,
        osnapIndex: osnapIndex,
        sortedLayerNames: __spreadArray([], __read(new Set(__spreadArray(__spreadArray([], __read(snapshot.layers.map(function (layer) { return layer.name; })), false), __read(layerGroups.keys()), false))), false).sort(function (a, b) { return a.localeCompare(b, undefined, { numeric: true }); })
    });
    i18n.setOnChange(function () {
        var _a, _b;
        readyStatus = (_a = snapshot.meta.title) !== null && _a !== void 0 ? _a : i18n.t('status.ready');
        if (!(measure === null || measure === void 0 ? void 0 : measure.isActive)) {
            measure === null || measure === void 0 ? void 0 : measure.refreshIdleStatus();
        }
        layerPanel === null || layerPanel === void 0 ? void 0 : layerPanel.refreshLayerLabels();
        (_b = measureSettingsRef.current) === null || _b === void 0 ? void 0 : _b.refreshLabels();
        toolbarCollapse.refreshLabels();
    });
    (_l = document
        .getElementById('mlcad-lang-btn')) === null || _l === void 0 ? void 0 : _l.addEventListener('click', function (event) {
        event.stopPropagation();
        i18n.toggleLocale();
    });
    controls.addEventListener('change', function () {
        acexCameraZoomUniform.value = camera.zoom;
        recomputeOsnapThresholdWcs();
        bumpSnapCacheKey();
        render();
    });
    if (measureEnabled && measure) {
        setupMeasurePointerInput(renderer.domElement, function () { return measure; }, render);
    }
    setupPanCursorFeedback(renderer.domElement, function () { return (measure === null || measure === void 0 ? void 0 : measure.isActive) === true; });
    renderer.domElement.addEventListener('contextmenu', function (event) {
        event.preventDefault();
    });
    document
        .querySelectorAll('#mlcad-toolbar button[data-action]')
        .forEach(function (button) {
        button.addEventListener('click', function () {
            var action = button.getAttribute('data-action');
            if (action === 'fit') {
                fit();
            }
            else if (action === 'clear-measurements') {
                measure === null || measure === void 0 ? void 0 : measure.clearAll();
            }
            else if (action === 'measure') {
                var mode = button.getAttribute('data-measure-mode');
                if (mode) {
                    measure === null || measure === void 0 ? void 0 : measure.setMode(mode);
                }
            }
        });
    });
    if (measureEnabled && measure) {
        window.addEventListener('keydown', function (event) {
            if (measure.handleKeyDown(event.key)) {
                event.preventDefault();
                return;
            }
            if (measure.handleSelectionKeyDown(event.key, event)) {
                event.preventDefault();
            }
        });
    }
    window.addEventListener('resize', function () {
        resize();
        recomputeOsnapThresholdWcs();
        bumpSnapCacheKey();
        render();
    });
    resize();
    if (snapshot.meta.initialView === 'current' && snapshot.meta.viewState) {
        var _u = snapshot.meta.viewState, centerX = _u.centerX, centerY = _u.centerY, zoom = _u.zoom;
        flyTo(centerX, centerY, zoom);
        render();
    }
    else {
        fit();
    }
    releaseLayerGroupsGeometryCpuArrays(layerGroups);
    releaseSnapshotBatchBuffers(snapshot);
    measure === null || measure === void 0 ? void 0 : measure.refreshIdleStatus();
    hideLoading();
}
function setupToolbarCollapse(i18n) {
    var sidebar = document.getElementById('mlcad-sidebar');
    var toggleBtn = document.getElementById('mlcad-toolbar-toggle');
    if (!sidebar || !toggleBtn) {
        return { refreshLabels: function () { } };
    }
    var collapsed = false;
    var closeSidePanels = function () {
        var layerDrawer = document.getElementById('mlcad-layer-drawer');
        var layersBtn = document.getElementById('mlcad-layers-btn');
        var settingsWrap = document.getElementById('mlcad-settings-wrap');
        var settingsBtn = document.getElementById('mlcad-settings-btn');
        var polarPanel = document.getElementById('mlcad-polar-angles');
        var polarBtn = document.getElementById('mlcad-polar-btn');
        if (layerDrawer)
            layerDrawer.hidden = true;
        layersBtn === null || layersBtn === void 0 ? void 0 : layersBtn.classList.remove('active');
        layersBtn === null || layersBtn === void 0 ? void 0 : layersBtn.setAttribute('aria-expanded', 'false');
        if (settingsWrap)
            settingsWrap.hidden = true;
        settingsBtn === null || settingsBtn === void 0 ? void 0 : settingsBtn.classList.remove('active');
        settingsBtn === null || settingsBtn === void 0 ? void 0 : settingsBtn.setAttribute('aria-expanded', 'false');
        if (polarPanel)
            polarPanel.hidden = true;
        polarBtn === null || polarBtn === void 0 ? void 0 : polarBtn.setAttribute('aria-expanded', 'false');
    };
    var syncToggle = function () {
        sidebar.classList.toggle('mlcad-sidebar--collapsed', collapsed);
        toggleBtn.innerHTML = collapsed
            ? acExHtmlIcons.chevronDown
            : acExHtmlIcons.chevronUp;
        toggleBtn.setAttribute('aria-expanded', String(!collapsed));
        toggleBtn.dataset.i18nKey = collapsed
            ? 'toolbar.expand'
            : 'toolbar.collapse';
        var label = i18n.t(collapsed ? 'toolbar.expand' : 'toolbar.collapse');
        toggleBtn.setAttribute('title', label);
        toggleBtn.setAttribute('aria-label', label);
    };
    toggleBtn.addEventListener('click', function (event) {
        event.stopPropagation();
        collapsed = !collapsed;
        if (collapsed)
            closeSidePanels();
        syncToggle();
    });
    syncToggle();
    return {
        refreshLabels: function () { return syncToggle(); }
    };
}
function setupLayerPanel(ctx) {
    var e_5, _a;
    var _b;
    var snapshot = ctx.snapshot, layerVisible = ctx.layerVisible, layerGroups = ctx.layerGroups, layerExtents = ctx.layerExtents, statusEl = ctx.statusEl, i18n = ctx.i18n, render = ctx.render, zoomToExtents = ctx.zoomToExtents, osnapIndex = ctx.osnapIndex, sortedLayerNames = ctx.sortedLayerNames;
    var layersBtn = document.getElementById('mlcad-layers-btn');
    var layerDrawer = document.getElementById('mlcad-layer-drawer');
    var layerList = document.getElementById('mlcad-layer-list');
    var layerClose = document.getElementById('mlcad-layer-close');
    var showAllBtn = document.getElementById('mlcad-layer-show-all');
    var hideAllBtn = document.getElementById('mlcad-layer-hide-all');
    if (!layersBtn || !layerDrawer || !layerList)
        return null;
    var layerRows = [];
    var sortedLayers = sortedLayerNames;
    var layerMeta = new Map(snapshot.layers.map(function (layer) { return [layer.name, layer]; }));
    var checkboxes = [];
    var setLayerVisible = function (name, visible) {
        layerVisible.set(name, visible);
        var group = layerGroups.get(name);
        if (group)
            group.visible = visible;
        osnapIndex === null || osnapIndex === void 0 ? void 0 : osnapIndex.setLayerHidden(name, !visible);
    };
    var setAllLayersVisible = function (visible) {
        var e_6, _a, e_7, _b;
        try {
            for (var sortedLayers_2 = __values(sortedLayers), sortedLayers_2_1 = sortedLayers_2.next(); !sortedLayers_2_1.done; sortedLayers_2_1 = sortedLayers_2.next()) {
                var name_1 = sortedLayers_2_1.value;
                layerVisible.set(name_1, visible);
                var group = layerGroups.get(name_1);
                if (group)
                    group.visible = visible;
            }
        }
        catch (e_6_1) { e_6 = { error: e_6_1 }; }
        finally {
            try {
                if (sortedLayers_2_1 && !sortedLayers_2_1.done && (_a = sortedLayers_2.return)) _a.call(sortedLayers_2);
            }
            finally { if (e_6) throw e_6.error; }
        }
        if (visible) {
            osnapIndex === null || osnapIndex === void 0 ? void 0 : osnapIndex.showAllLayers();
        }
        else {
            osnapIndex === null || osnapIndex === void 0 ? void 0 : osnapIndex.hideAllLayers(sortedLayers);
        }
        try {
            for (var checkboxes_1 = __values(checkboxes), checkboxes_1_1 = checkboxes_1.next(); !checkboxes_1_1.done; checkboxes_1_1 = checkboxes_1.next()) {
                var checkbox = checkboxes_1_1.value;
                checkbox.checked = visible;
            }
        }
        catch (e_7_1) { e_7 = { error: e_7_1 }; }
        finally {
            try {
                if (checkboxes_1_1 && !checkboxes_1_1.done && (_b = checkboxes_1.return)) _b.call(checkboxes_1);
            }
            finally { if (e_7) throw e_7.error; }
        }
        render();
    };
    var _loop_1 = function (name_2) {
        var meta = layerMeta.get(name_2);
        var row = document.createElement('label');
        row.className = 'mlcad-layer-item';
        var checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = layerVisible.get(name_2) !== false;
        checkbox.addEventListener('change', function () {
            setLayerVisible(name_2, checkbox.checked);
            render();
        });
        checkboxes.push(checkbox);
        var swatch = document.createElement('span');
        swatch.className = 'mlcad-layer-swatch';
        var color = (_b = meta === null || meta === void 0 ? void 0 : meta.color) !== null && _b !== void 0 ? _b : 0xffffff;
        swatch.style.background = "#".concat(color.toString(16).padStart(6, '0'));
        var nameEl = document.createElement('span');
        nameEl.className = 'mlcad-layer-name';
        nameEl.textContent = name_2;
        nameEl.title = name_2;
        var zoomBtn = document.createElement('button');
        zoomBtn.type = 'button';
        zoomBtn.className = 'mlcad-layer-zoom';
        var updateZoomLabels = function () {
            var label = i18n.t('layers.zoomTo', { name: name_2 });
            zoomBtn.title = label;
            zoomBtn.setAttribute('aria-label', label);
        };
        updateZoomLabels();
        zoomBtn.innerHTML = acExHtmlIcons.zoomBox;
        var extents = layerExtents.get(name_2);
        if (!extents) {
            zoomBtn.disabled = true;
        }
        else {
            zoomBtn.addEventListener('click', function (event) {
                event.preventDefault();
                event.stopPropagation();
                zoomToExtents(extents);
                statusEl.textContent = i18n.t('status.zoomLayer', { name: name_2 });
            });
        }
        layerRows.push({ name: name_2, zoomBtn: zoomBtn });
        row.append(checkbox, swatch, nameEl, zoomBtn);
        layerList.appendChild(row);
    };
    try {
        for (var sortedLayers_1 = __values(sortedLayers), sortedLayers_1_1 = sortedLayers_1.next(); !sortedLayers_1_1.done; sortedLayers_1_1 = sortedLayers_1.next()) {
            var name_2 = sortedLayers_1_1.value;
            _loop_1(name_2);
        }
    }
    catch (e_5_1) { e_5 = { error: e_5_1 }; }
    finally {
        try {
            if (sortedLayers_1_1 && !sortedLayers_1_1.done && (_a = sortedLayers_1.return)) _a.call(sortedLayers_1);
        }
        finally { if (e_5) throw e_5.error; }
    }
    var setDrawerOpen = function (open) {
        layerDrawer.hidden = !open;
        layersBtn.classList.toggle('active', open);
        layersBtn.setAttribute('aria-expanded', String(open));
    };
    layersBtn.addEventListener('click', function (event) {
        event.stopPropagation();
        setDrawerOpen(layerDrawer.hidden);
    });
    layerClose === null || layerClose === void 0 ? void 0 : layerClose.addEventListener('click', function () { return setDrawerOpen(false); });
    showAllBtn === null || showAllBtn === void 0 ? void 0 : showAllBtn.addEventListener('click', function () { return setAllLayersVisible(true); });
    hideAllBtn === null || hideAllBtn === void 0 ? void 0 : hideAllBtn.addEventListener('click', function () { return setAllLayersVisible(false); });
    document.addEventListener('click', function (event) {
        if (layerDrawer.hidden)
            return;
        var target = event.target;
        if (!(target instanceof Node))
            return;
        var sidebar = document.getElementById('mlcad-sidebar');
        if (sidebar === null || sidebar === void 0 ? void 0 : sidebar.contains(target))
            return;
        setDrawerOpen(false);
    });
    return {
        refreshLayerLabels: function () {
            var e_8, _a;
            try {
                for (var layerRows_1 = __values(layerRows), layerRows_1_1 = layerRows_1.next(); !layerRows_1_1.done; layerRows_1_1 = layerRows_1.next()) {
                    var row = layerRows_1_1.value;
                    var label = i18n.t('layers.zoomTo', { name: row.name });
                    row.zoomBtn.title = label;
                    row.zoomBtn.setAttribute('aria-label', label);
                }
            }
            catch (e_8_1) { e_8 = { error: e_8_1 }; }
            finally {
                try {
                    if (layerRows_1_1 && !layerRows_1_1.done && (_a = layerRows_1.return)) _a.call(layerRows_1);
                }
                finally { if (e_8) throw e_8.error; }
            }
        }
    };
}
function createLineObject(batch, wideLineMaterials, wideLineResolution) {
    if (batch.positions.length < 6)
        return null;
    if (batch.lineWidth != null && batch.lineWidth > 0) {
        var geometry_1 = new LineSegmentsGeometry();
        geometry_1.setPositions(batch.positions);
        var material_1 = createViewerLineMaterial(batch, wideLineResolution);
        wideLineMaterials.push(material_1);
        var object_1 = new LineSegments2(geometry_1, material_1);
        object_1.position.set(batch.offset[0], batch.offset[1], batch.offset[2]);
        return object_1;
    }
    var geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(batch.positions, 3));
    if (batch.indices && batch.indices.length > 0) {
        geometry.setIndex(new THREE.BufferAttribute(batch.indices, 1));
    }
    if (batch.linePattern &&
        batch.lineDistances &&
        batch.lineDistances.length > 0) {
        geometry.setAttribute('lineDistance', new THREE.BufferAttribute(batch.lineDistances, 1));
    }
    var material = createViewerLineMaterial(batch);
    var object = new THREE.LineSegments(geometry, material);
    object.position.set(batch.offset[0], batch.offset[1], batch.offset[2]);
    return object;
}
/** Same defaults as {@link AcTrBaseView#createCameraControls}, plus left-button pan
 * for mouse and macOS trackpad three-finger drag. */
function createOrbitControls(camera, domElement) {
    var controls = new OrbitControls(camera, domElement);
    controls.enableDamping = false;
    controls.autoRotate = false;
    controls.enableRotate = false;
    controls.zoomSpeed = 5;
    controls.zoomToCursor = true;
    setOrbitLeftButtonPan(controls, true);
    controls.touches = {
        ONE: THREE.TOUCH.PAN,
        TWO: THREE.TOUCH.DOLLY_PAN
    };
    controls.update();
    return controls;
}
/**
 * Idle: left + middle pan (trackpad / mouse). Measuring: middle only so left-click
 * picking does not fight OrbitControls — matches {@link AcTrLayoutView} mode switch.
 */
function setOrbitLeftButtonPan(controls, enableLeftPan) {
    controls.mouseButtons = enableLeftPan
        ? {
            LEFT: THREE.MOUSE.PAN,
            MIDDLE: THREE.MOUSE.PAN
        }
        : {
            MIDDLE: THREE.MOUSE.PAN
        };
}
/** Grabbing cursor while middle-button or idle left-button pan is held. */
function setupPanCursorFeedback(domElement, isMeasureActive) {
    var panPointerId = null;
    var clearPanCursor = function (event) {
        if (panPointerId === null || event.pointerId !== panPointerId)
            return;
        panPointerId = null;
        domElement.style.cursor = '';
    };
    domElement.addEventListener('pointerdown', function (event) {
        var isMiddlePan = event.button === 1;
        var isLeftPan = event.button === 0 && !isMeasureActive();
        if (!isMiddlePan && !isLeftPan)
            return;
        panPointerId = event.pointerId;
        domElement.style.cursor = 'grabbing';
    });
    // Capture release even when the pointer leaves the canvas.
    window.addEventListener('pointerup', clearPanCursor);
    window.addEventListener('pointercancel', clearPanCursor);
}
/**
 * Left-button measure picking / selection on capture so selection can block
 * OrbitControls pan; while a tool is active left pan is already toggled off.
 */
function setupMeasurePointerInput(domElement, getMeasure, render) {
    var pendingMove = null;
    var moveRaf = 0;
    var flushPointerMove = function () {
        moveRaf = 0;
        var sample = pendingMove;
        pendingMove = null;
        if (!sample)
            return;
        var measure = getMeasure();
        if (!measure.isActive)
            return;
        measure.handlePointerMove(sample.clientX, sample.clientY);
        render();
    };
    domElement.addEventListener('pointerdown', function (event) {
        if (event.button !== 0)
            return;
        var measure = getMeasure();
        if (measure.isActive) {
            if (measure.handlePointerDown(event.clientX, event.clientY)) {
                render();
            }
            return;
        }
        // Capture phase: stop before OrbitControls starts left-button pan.
        if (measure.handleSelectionPointerDown(event.clientX, event.clientY)) {
            event.stopImmediatePropagation();
            render();
        }
    }, true);
    domElement.addEventListener('pointermove', function (event) {
        var measure = getMeasure();
        if (!measure.isActive)
            return;
        pendingMove = { clientX: event.clientX, clientY: event.clientY };
        if (moveRaf === 0) {
            moveRaf = requestAnimationFrame(flushPointerMove);
        }
    });
}
function createPointObject(batch) {
    if (batch.positions.length < 3)
        return null;
    var geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(batch.positions, 3));
    var material = createViewerPointsMaterial(batch);
    var object = new THREE.Points(geometry, material);
    object.position.set(batch.offset[0], batch.offset[1], batch.offset[2]);
    return object;
}
function createMeshObject(batch) {
    if (!batch.indices || batch.indices.length < 3) {
        return null;
    }
    var geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(batch.positions, 3));
    geometry.setIndex(new THREE.BufferAttribute(batch.indices, 1));
    if (batch.gradientFill &&
        batch.gradientPositions &&
        batch.gradientPositions.length >= 2) {
        geometry.setAttribute('gradientPosition', new THREE.BufferAttribute(batch.gradientPositions, 2));
    }
    var material = createViewerMeshMaterial(batch);
    var object = new THREE.Mesh(geometry, material);
    object.position.set(batch.offset[0], batch.offset[1], batch.offset[2]);
    return object;
}
bootstrap();
//# sourceMappingURL=AcExHtmlViewerRuntime.js.map