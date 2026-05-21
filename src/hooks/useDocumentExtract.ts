import { useCallback, useState } from 'react'
import { extractDocument } from '../api/extractDocument'
import { validateFile } from '../lib/fileValidation'
import type { ExtractResponse, Student } from '../types/extract'

export type ExtractStatus = 'idle' | 'loading' | 'success' | 'error'

export function useDocumentExtract() {
  const [status, setStatus] = useState<ExtractStatus>('idle')
  const [file, setFile] = useState<File | null>(null)
  const [fileError, setFileError] = useState<string | null>(null)
  const [response, setResponse] = useState<ExtractResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  const students: Student[] = response?.raw_gemini?.students ?? []

  const selectFile = useCallback((next: File | null) => {
    if (!next) {
      setFile(null)
      setFileError(null)
      return
    }
    const validationError = validateFile(next)
    if (validationError) {
      setFile(null)
      setFileError(validationError)
      return
    }
    setFile(next)
    setFileError(null)
    setResponse(null)
    setError(null)
    setStatus('idle')
  }, [])

  const clear = useCallback(() => {
    setFile(null)
    setFileError(null)
    setResponse(null)
    setError(null)
    setStatus('idle')
  }, [])

  const extract = useCallback(async () => {
    if (!file) return

    setStatus('loading')
    setError(null)
    setResponse(null)

    try {
      const result = await extractDocument(file)
      setResponse(result)
      setStatus('success')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Extraction failed')
      setStatus('error')
    }
  }, [file])

  return {
    status,
    file,
    fileError,
    response,
    error,
    students,
    selectFile,
    clear,
    extract,
    isLoading: status === 'loading',
  }
}
