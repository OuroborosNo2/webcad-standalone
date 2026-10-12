var SONG_SOURCE_FONT = /(?:sim|n?sim)sun|songti|stsong|宋体/i;
/** Maps the original CAD/SVG font declaration to an embedded PDF font. */
export function resolveWebCadEmbeddedFont(declaredFamilies, fallbackFontFamily, songFontFamily) {
    return songFontFamily && SONG_SOURCE_FONT.test(declaredFamilies)
        ? songFontFamily
        : fallbackFontFamily;
}
//# sourceMappingURL=AcApPdfFontResolver.js.map