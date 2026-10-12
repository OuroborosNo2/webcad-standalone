const ODA_CONVERT_ENDPOINT = '/api/v1/conversions/dwg-to-dxf'

interface OdaErrorResponse {
  error?: { message?: string }
}

const convertedFileName = (sourceName: string): string =>
  sourceName.replace(/\.dwg$/i, '') + '.dxf'

export const isDwgFile = (file: File): boolean => /\.dwg$/i.test(file.name)

/** Converts a local DWG with the WebCAD host's ODA service. */
export async function convertDwgWithOda(file: File): Promise<File> {
  const response = await fetch(
    `${ODA_CONVERT_ENDPOINT}?filename=${encodeURIComponent(file.name)}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/octet-stream'
      },
      body: file
    }
  )

  if (!response.ok) {
    let message = `ODA 转换失败（HTTP ${response.status}）`
    try {
      const body = (await response.json()) as OdaErrorResponse
      if (body.error?.message) message = body.error.message
    } catch {
      // Keep the HTTP fallback when the response is not JSON.
    }
    throw new Error(message)
  }

  const dxf = await response.blob()
  if (dxf.size === 0) {
    throw new Error('ODA 返回了空的 DXF 文件')
  }
  return new File([dxf], convertedFileName(file.name), {
    type: 'application/dxf',
    lastModified: Date.now()
  })
}
