import type { ExtractMeta } from '../types/extract'

interface ExtractionMetaProps {
  meta: ExtractMeta
}

export function ExtractionMeta({ meta }: ExtractionMetaProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-sm font-semibold text-slate-800">Extraction summary</h2>
      <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
        <div>
          <dt className="text-slate-500">Students</dt>
          <dd className="font-medium text-slate-900">{meta.student_count}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Detected type</dt>
          <dd className="font-medium text-slate-900">{meta.detected_type}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Document type</dt>
          <dd className="font-medium text-slate-900">{meta.document_type}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Text truncated</dt>
          <dd className="font-medium text-slate-900">
            {meta.text_truncated ? 'Yes' : 'No'}
          </dd>
        </div>
      </dl>
      {meta.extracted_text_preview && (
        <details className="mt-4">
          <summary className="cursor-pointer text-sm font-medium text-indigo-600 hover:text-indigo-700">
            View extracted text preview
          </summary>
          <pre className="mt-2 max-h-48 overflow-auto rounded-lg bg-slate-100 p-3 text-xs whitespace-pre-wrap text-slate-700">
            {meta.extracted_text_preview}
          </pre>
        </details>
      )}
    </div>
  )
}
