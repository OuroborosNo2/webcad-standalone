import {
  AUTO_CAD_COLOR_INDEX,
  aciIndexForRgb,
  applyAutocadPaperColor,
  snapRgbToAutocadAci
} from '../src/AcApAciColorProfile'

test('ACI table matches AutoCAD primaries (1 red, 2 yellow, 3 green, 30 orange)', () => {
  expect(AUTO_CAD_COLOR_INDEX[1]).toBe(0xff0000)
  expect(AUTO_CAD_COLOR_INDEX[2]).toBe(0xffff00)
  expect(AUTO_CAD_COLOR_INDEX[3]).toBe(0x00ff00)
  expect(AUTO_CAD_COLOR_INDEX[30]).toBe(0xff7f00)
  expect(aciIndexForRgb(0xff7f00)).toBe(30)
})

test('applyAutocadPaperColor keeps black and ACI entries; remaps near-white', () => {
  expect(applyAutocadPaperColor(0x000000)).toBe(0x000000)
  expect(applyAutocadPaperColor(0xff7f00)).toBe(0xff7f00)
  expect(applyAutocadPaperColor(0xfefefe)).toBe(0x000000)
  expect(applyAutocadPaperColor(0xffffff)).toBe(0x000000)
})

test('near-miss snap repairs tiny RGB drift toward ACI palette', () => {
  // ACI 30 = 0xff7f00; drift +1 green channel
  expect(applyAutocadPaperColor(0xff8000)).toBe(0xff7f00)
  expect(snapRgbToAutocadAci(0xff8000)).toBe(0xff7f00)
})
