import * as THREE from 'three'
import {AcTrBatchHighlightState} from '../src/batch/highlight/AcTrBatchHighlightState'
import {syncBatchHighlightMaterial, releaseBatchHighlightMaterial, installBatchHighlightRenderer} from '../src/batch/highlight/AcTrBatchHighlightShaders'

describe('batch highlight material isolation', () => {
  for (const type of ['line', 'mesh', 'shader']) {
    it(`isolates shared ${type} materials, hover, and deselection`, () => {
      const source = type === 'line' ? new THREE.LineBasicMaterial() : type === 'mesh' ? new THREE.MeshBasicMaterial() : new THREE.ShaderMaterial({vertexShader:'void main() { gl_Position=vec4(position,1.0); }',fragmentShader:'void main() { gl_FragColor=vec4(1.0);\n#include <dithering_fragment>\n}'})
      const a=new THREE.Mesh(undefined, source), b=new THREE.Mesh(undefined, source)
      const sa=new AcTrBatchHighlightState(), sb=new AcTrBatchHighlightState()
      sa.setHighlight(0,'select',true)
      syncBatchHighlightMaterial(a,sa)
      expect(a.material).not.toBe(source)
      expect(b.material).toBe(source)
      expect(source.userData.batchHighlightPatched).toBeUndefined()
      sb.setHighlight(1,'hover',true)
      syncBatchHighlightMaterial(b,sb)
      expect(a.material).not.toBe(b.material)
      const ua=a.material.userData.batchHighlightUniforms
      const ub=b.material.userData.batchHighlightUniforms
      expect(ua.u_highlightMask.value).not.toBe(ub.u_highlightMask.value)
      const owned=a.material, dispose=jest.spyOn(owned,'dispose')
      sa.clearAll();syncBatchHighlightMaterial(a,sa)
      expect(a.material).toBe(source);expect(dispose).toHaveBeenCalledTimes(1)
      expect(b.material.userData.batchHighlightUniforms).toBe(ub)
      releaseBatchHighlightMaterial(b);expect(b.material).toBe(source)
    })
  }
  it('preserves source callbacks and follows a layer material replacement', () => {
    const source=new THREE.LineBasicMaterial(), callback=jest.fn()
    source.onBeforeCompile=callback
    const a=new THREE.Mesh(undefined,source), state=new AcTrBatchHighlightState()
    state.setHighlight(0,'select',true);syncBatchHighlightMaterial(a,state)
    a.material.onBeforeCompile({uniforms:{},vertexShader:'void main() {}',fragmentShader:'#include <dithering_fragment>'} as any,{} as any)
    expect(callback).toHaveBeenCalledTimes(1)
    const old=a.material, dispose=jest.spyOn(old,'dispose'), replacement=new THREE.LineBasicMaterial({color:0xff0000})
    a.material=replacement;syncBatchHighlightMaterial(a,state)
    expect(dispose).toHaveBeenCalledTimes(1)
    expect(a.material).not.toBe(replacement)
    state.clearAll();syncBatchHighlightMaterial(a,state)
    expect(a.material).toBe(replacement)
  })
  it('isolates material arrays without disposing shared sources', () => {
    const source=[new THREE.MeshBasicMaterial(),new THREE.MeshBasicMaterial()]
    const a=new THREE.Mesh(undefined,source), state=new AcTrBatchHighlightState()
    const spies=source.map(m=>jest.spyOn(m,'dispose'))
    state.setHighlight(0,'select',true);syncBatchHighlightMaterial(a,state)
    expect(a.material[0]).not.toBe(source[0]);expect(a.material[1]).not.toBe(source[1])
    releaseBatchHighlightMaterial(a);expect(a.material).toBe(source)
    spies.forEach(s=>expect(s).not.toHaveBeenCalled())
  })
  it('uploads an empty mask when the last slot is cleared before the next flush', () => {
    const a=new THREE.Mesh(undefined,new THREE.MeshBasicMaterial()), state=new AcTrBatchHighlightState()
    state.setHighlight(0,'select',true)
    syncBatchHighlightMaterial(a,state);installBatchHighlightRenderer(a,state)
    state.clearAll()
    a.onBeforeRender({} as any,{} as any,{} as any,a.geometry,a.material,{} as any)
    const pixels=a.material.userData.batchHighlightUniforms.u_highlightMask.value.image.data
    expect(pixels[0]).toBe(0);expect(pixels[1]).toBe(0)
    releaseBatchHighlightMaterial(a)
  })
})
