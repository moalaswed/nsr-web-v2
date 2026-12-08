import { NextRequest, NextResponse } from 'next/server'
import path from 'path'
import fs from 'fs/promises'

// Supported MIME types mapping
const MIME_TYPES: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
}

interface RouteParams {
  params: Promise<{
    filename: string
  }>
}

export async function GET(
  _request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { filename } = await params

    if (!filename) {
      return new NextResponse('File not found', { status: 404 })
    }

    // Path traversal protection: sanitize filename to base name
    const safeFilename = path.basename(filename)

    // Candidate directory search paths in priority order
    const candidateDirectories = [
      path.join(process.cwd(), 'public', 'uploads'),
      path.join('/home/nsrly/new_nsr_webv2/public/uploads'),
      path.join('/home/nsrly/public_html/uploads'),
    ]

    let fileBuffer: Buffer | null = null
    let matchedExt = ''

    for (const dir of candidateDirectories) {
      try {
        const filePath = path.join(dir, safeFilename)

        // Verify resolved path stays strictly within the candidate directory
        if (!path.resolve(filePath).startsWith(path.resolve(dir))) {
          continue
        }

        const buffer = await fs.readFile(/*turbopackIgnore: true*/ filePath)
        fileBuffer = buffer
        matchedExt = path.extname(safeFilename).toLowerCase()
        break
      } catch {
        // File does not exist in this directory, continue checking next
        continue
      }
    }

    if (!fileBuffer) {
      return new NextResponse('File not found', { status: 404 })
    }

    const contentType = MIME_TYPES[matchedExt] || 'application/octet-stream'

    return new NextResponse(new Uint8Array(fileBuffer), {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
        'Content-Length': fileBuffer.byteLength.toString(),
      },
    })
  } catch (error) {
    console.error('Error serving upload file:', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}
