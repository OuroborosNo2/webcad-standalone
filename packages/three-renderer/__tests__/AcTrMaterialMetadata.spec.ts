import * as THREE from 'three'

import {
  followsLayerColor,
  followsLayerStyle,
  setMaterialMetadata
} from '../src/style/AcTrMaterialMetadata'

describe('followsLayerColor', () => {
  it('recolours only explicitly colour-bound materials', () => {
    const material = new THREE.LineBasicMaterial()
    setMaterialMetadata(material, { isByLayerColor: true, isForeground: true })
    expect(followsLayerColor(material)).toBe(true)
  })
  test.each([false, undefined])(
    'preserves independent colour when flag is %s',
    flag => {
      const material = new THREE.LineBasicMaterial({ color: 0xff0000 })
      setMaterialMetadata(material, {
        isByLayerColor: flag,
        isByLayerLineType: true,
        isByLayerLineWeight: true,
        isByLayerTransparency: true
      })
      expect(followsLayerColor(material)).toBe(false)
    }
  )
})

describe('followsLayerStyle', () => {
  it('returns true when material is ByLayer color on the target layer', () => {
    const material = new THREE.LineBasicMaterial()
    setMaterialMetadata(material, {
      layer: 'WALL',
      isByLayerColor: true
    })

    expect(followsLayerStyle(material, 'WALL')).toBe(true)
  })

  it('returns true when objectLayerName matches after INSERT inheritance', () => {
    const material = new THREE.LineBasicMaterial()
    setMaterialMetadata(material, {
      layer: '0',
      isByLayerColor: true
    })

    expect(followsLayerStyle(material, 'INSERT', 'INSERT')).toBe(true)
    expect(followsLayerStyle(material, 'INSERT')).toBe(false)
  })

  it('returns false for explicit foreground materials', () => {
    const material = new THREE.LineBasicMaterial()
    setMaterialMetadata(material, {
      layer: 'WALL',
      isForeground: true
    })

    expect(followsLayerStyle(material, 'WALL')).toBe(false)
  })

  it('returns true for other ByLayer bindings without explicit color flag', () => {
    const material = new THREE.LineBasicMaterial()
    setMaterialMetadata(material, {
      layer: 'WALL',
      isByLayerLineWeight: true
    })

    expect(followsLayerStyle(material, 'WALL')).toBe(true)
  })
})
