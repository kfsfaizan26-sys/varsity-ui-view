import { parseInvalidStudentIndices } from '../lib/validationErrors'
import type { Student } from '../types/extract'

interface StudentsTableProps {
  students: Student[]
  validationErrors: string[]
}

function formatGuardian(student: Student): string {
  const g = student.guardians?.[0]
  if (!g?.name) return '—'
  return g.relationship ? `${g.name} (${g.relationship})` : g.name
}

export function StudentsTable({ students, validationErrors }: StudentsTableProps) {
  const invalidIndices = parseInvalidStudentIndices(validationErrors)

  if (students.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm text-slate-600">No students extracted.</p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-800">
          Students ({students.length})
        </h2>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 font-medium text-slate-600">#</th>
              <th className="px-4 py-3 font-medium text-slate-600">Roll No</th>
              <th className="px-4 py-3 font-medium text-slate-600">Name</th>
              <th className="px-4 py-3 font-medium text-slate-600">Phone</th>
              <th className="px-4 py-3 font-medium text-slate-600">Address</th>
              <th className="px-4 py-3 font-medium text-slate-600">Guardian</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {students.map((student, index) => (
              <tr
                key={`${student.identifiers.roll_number ?? index}-${index}`}
                className={
                  invalidIndices.has(index)
                    ? 'bg-amber-50'
                    : 'hover:bg-slate-50'
                }
              >
                <td className="px-4 py-3 text-slate-500">{index + 1}</td>
                <td className="px-4 py-3 font-medium text-slate-900">
                  {student.identifiers.roll_number ?? '—'}
                </td>
                <td className="px-4 py-3 text-slate-900">
                  {student.personal.full_name ?? '—'}
                </td>
                <td
                  className={`px-4 py-3 ${
                    invalidIndices.has(index)
                      ? 'font-medium text-amber-800'
                      : 'text-slate-700'
                  }`}
                >
                  {student.contact.phone ?? '—'}
                </td>
                <td className="max-w-xs px-4 py-3 text-slate-700">
                  {student.contact.address?.line1 ?? '—'}
                </td>
                <td className="px-4 py-3 text-slate-700">
                  {formatGuardian(student)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
