import { AcApDocManager } from '../../app'
import {
  ACAP_AUTOCAD_2010_DXF_VERSION,
  acapNormalizeDxfForAutoCad2010
} from '../../util/AcApDxfExportCompat'
import { AcApWebCadAdapter } from '../../service/AcApWebCadAdapter'

/**
 * Utility class for exporting the current CAD drawing to DXF format.
 */
export class AcApDxfConvertor {
  /**
   * Exports the current drawing database to a DXF file and downloads it.
   */
  convert() {
    const document = AcApDocManager.instance.curDocument
    const baseDxf = document.sourceDxfBytes ?? document.sourceDxf
    const dxfContent = baseDxf
      ? new AcApWebCadAdapter(document).exportIncrementalFromSource(baseDxf)
      : acapNormalizeDxfForAutoCad2010(
          document.database.dxfOut(undefined, 6, ACAP_AUTOCAD_2010_DXF_VERSION)
        )
    const baseName = this.getBaseName(document.fileName || document.docTitle)
    this.createFileAndDownloadIt(
      dxfContent,
      `${baseName}.dxf`
    )
  }
  private createFileAndDownloadIt(
    dxfContent: string | Uint8Array,
    fileName: string
  ) {
    const blobPart: BlobPart =
      typeof dxfContent === 'string' ? dxfContent : new Uint8Array(dxfContent)
    const dxfBlob = new Blob([blobPart], {
      type: 'application/dxf;charset=utf-8'
    })
    const url = URL.createObjectURL(dxfBlob)
    const downloadLink = document.createElement('a')
    downloadLink.href = url
    downloadLink.download = fileName
    document.body.appendChild(downloadLink)
    downloadLink.click()
    document.body.removeChild(downloadLink)
    URL.revokeObjectURL(url)
  }
  private getBaseName(fileName: string) {
    const normalizedName = fileName?.trim() || 'drawing'
    return normalizedName.replace(/\.[^.]+$/, '') || 'drawing'
  }
}
