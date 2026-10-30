module.exports = {
  preset: 'ts-jest', testEnvironment: 'node',
  testMatch: ['**/AcApObjectGroups.spec.ts', '**/AcApSharedBlocks.spec.ts', '**/AcApDxfIncrementalPatcher.spec.ts', '**/AcApBlockAttributeDisplay.spec.ts', '**/AcApDxfTextStyleDefaults.spec.ts', '**/AcApDxfOdaReadable.spec.ts', '**/AcApSceneVectorSvg.spec.ts', '**/AcApAciColorProfile.spec.ts', '**/AcTrPlainCjkFrameFit.spec.ts', '**/AcTrTextBaseline.spec.ts'],
  transform: { '^.+\\.tsx?$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.jest.json' }] },
  moduleNameMapper: { '^lodash-es$': 'lodash' }
}
