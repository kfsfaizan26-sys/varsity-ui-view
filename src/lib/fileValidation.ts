export const MAX_FILE_SIZE = 10 * 1024 * 1024

const ALLOWED_EXTENSIONS = ['.pdf', '.xlsx', '.xls'] as const

const ALLOWED_MIME_PREFIXES = ['image/'] as const

const ALLOWED_MIME_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-excel',
] as const

function hasAllowedExtension(name: string): boolean {
  const lower = name.toLowerCase()
  return ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext))
}

export function validateFile(file: File): string | null {
  if (file.size > MAX_FILE_SIZE) {
    return `File is too large. Maximum size is ${MAX_FILE_SIZE / (1024 * 1024)} MB.`
  }

  const mimeOk =
    ALLOWED_MIME_PREFIXES.some((p) => file.type.startsWith(p)) ||
    (ALLOWED_MIME_TYPES as readonly string[]).includes(file.type)

  const extOk = hasAllowedExtension(file.name)

  if (!mimeOk && !extOk) {
    return 'Unsupported file type. Upload an image, PDF, or Excel file (.xlsx, .xls).'
  }

  return null
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
