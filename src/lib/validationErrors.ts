const STUDENT_INDEX_RE = /students\[(\d+)\]/g

export function parseInvalidStudentIndices(
  validationErrors: string[],
): Set<number> {
  const indices = new Set<number>()
  for (const err of validationErrors) {
    for (const match of err.matchAll(STUDENT_INDEX_RE)) {
      indices.add(Number(match[1]))
    }
  }
  return indices
}
