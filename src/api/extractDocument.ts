import type { ExtractResponse } from '../types/extract'

const DEFAULT_BASE_URL = 'https://varsity-production.up.railway.app'

function getApiBase(): string {
  if (import.meta.env.DEV) {
    return ''
  }
  return import.meta.env.VITE_API_BASE_URL ?? DEFAULT_BASE_URL
}

export async function extractDocument(file: File): Promise<ExtractResponse> {
  const base = getApiBase()
  const url = `${base}/api/v1/documents/extract?document_type=admission_form`

  const formData = new FormData()
  formData.append('file', file)

  const res = await fetch(url, {
    method: 'POST',
    body: formData,
  })

  if (!res.ok) {
    let message = `Request failed (${res.status})`
    try {
      const errBody = (await res.json()) as { detail?: string; message?: string }
      message = errBody.detail ?? errBody.message ?? message
    } catch {
      // use default message
    }
    throw new Error(message)
  }

  return res.json() as Promise<ExtractResponse>
}
