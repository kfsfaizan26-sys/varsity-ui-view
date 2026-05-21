interface ValidationBannerProps {
  success: boolean
  validationErrors: string[]
  warnings: string[]
  studentCount: number
}

export function ValidationBanner({
  success,
  validationErrors,
  warnings,
  studentCount,
}: ValidationBannerProps) {
  const hasValidationErrors = validationErrors.length > 0
  const hasWarnings = warnings.length > 0

  if (!hasValidationErrors && !hasWarnings && success) {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
        Extraction completed successfully — {studentCount} student
        {studentCount === 1 ? '' : 's'} found.
      </div>
    )
  }

  if (!hasValidationErrors && !hasWarnings && !success && studentCount > 0) {
    return (
      <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        Extraction finished with issues — {studentCount} student
        {studentCount === 1 ? '' : 's'} extracted. Review validation errors below.
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {!success && studentCount > 0 && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Extraction finished with issues — {studentCount} student
          {studentCount === 1 ? '' : 's'} extracted.
        </div>
      )}
      {success && !hasValidationErrors && (
        <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Extraction completed successfully.
        </div>
      )}
      {hasValidationErrors && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
          <p className="text-sm font-medium text-amber-900">
            Validation errors ({validationErrors.length})
          </p>
          <ul className="mt-2 list-inside list-disc text-sm text-amber-800">
            {validationErrors.map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        </div>
      )}
      {hasWarnings && (
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
          <p className="text-sm font-medium text-slate-800">Warnings</p>
          <ul className="mt-2 list-inside list-disc text-sm text-slate-600">
            {warnings.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
