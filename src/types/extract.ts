export interface StudentAddress {
  line1?: string
}

export interface StudentContact {
  phone?: string
  address?: StudentAddress
}

export interface StudentPersonal {
  full_name?: string
  first_name?: string
  last_name?: string
}

export interface StudentIdentifiers {
  roll_number?: string
}

export interface Guardian {
  name?: string
  relationship?: string
}

export interface Student {
  identifiers: StudentIdentifiers
  personal: StudentPersonal
  contact: StudentContact
  guardians: Guardian[]
  academic: Record<string, unknown>
  meta: Record<string, unknown>
}

export interface ExtractMeta {
  detected_type: string
  document_type: string
  validation_errors: string[]
  warnings: string[]
  text_truncated: boolean
  student_count: number
  extracted_text_preview: string
}

export interface ExtractResponse {
  success: boolean
  data: unknown[]
  meta: ExtractMeta
  raw_gemini: {
    students: Student[]
  }
}
