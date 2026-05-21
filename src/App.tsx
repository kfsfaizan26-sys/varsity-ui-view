import { FileUpload } from './components/FileUpload'
import { ExtractionMeta } from './components/ExtractionMeta'
import { LoadingOverlay } from './components/LoadingOverlay'
import { StudentsTable } from './components/StudentsTable'
import { ValidationBanner } from './components/ValidationBanner'
import { useDocumentExtract } from './hooks/useDocumentExtract'

function App() {
  const {
    file,
    fileError,
    response,
    error,
    students,
    isLoading,
    selectFile,
    clear,
    extract,
  } = useDocumentExtract()

  const showResults = response !== null || error !== null

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Document Extract
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Upload an admission document (image, PDF, or Excel) to extract student
            details.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
        <FileUpload
          file={file}
          fileError={fileError}
          isLoading={isLoading}
          onSelectFile={selectFile}
          onClear={clear}
          onExtract={extract}
        />

        {isLoading && <LoadingOverlay />}

        {error && (
          <div
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            role="alert"
          >
            <p className="font-medium">Extraction failed</p>
            <p className="mt-1">{error}</p>
            <p className="mt-2 text-xs text-red-600">
              In development, the API is proxied via /api. Check that the backend
              is reachable and CORS is configured for production builds.
            </p>
          </div>
        )}

        {showResults && response && (
          <div className="space-y-6">
            <ValidationBanner
              success={response.success}
              validationErrors={response.meta.validation_errors}
              warnings={response.meta.warnings}
              studentCount={response.meta.student_count}
            />
            <ExtractionMeta meta={response.meta} />
            <StudentsTable
              students={students}
              validationErrors={response.meta.validation_errors}
            />
          </div>
        )}
      </main>
    </div>
  )
}

export default App
