import { resolvePdfPageSizeMm } from '../src/AcApPdfConvertor'

test('explicit page size wins over viewBox', () => {
  expect(resolvePdfPageSizeMm(420, 297, 100, 200)).toEqual({
    pageWidth: 420,
    pageHeight: 297
  })
})

test('tall viewBox picks portrait A4', () => {
  expect(resolvePdfPageSizeMm(undefined, undefined, 200, 290)).toEqual({
    pageWidth: 210,
    pageHeight: 297
  })
})

test('wide viewBox picks landscape A4', () => {
  expect(resolvePdfPageSizeMm(undefined, undefined, 290, 200)).toEqual({
    pageWidth: 297,
    pageHeight: 210
  })
})

test('large wide viewBox picks landscape A3', () => {
  expect(resolvePdfPageSizeMm(undefined, undefined, 400, 280)).toEqual({
    pageWidth: 420,
    pageHeight: 297
  })
})

test('missing viewBox falls back to portrait A4', () => {
  expect(resolvePdfPageSizeMm(undefined, undefined, 0, 0)).toEqual({
    pageWidth: 210,
    pageHeight: 297
  })
})
