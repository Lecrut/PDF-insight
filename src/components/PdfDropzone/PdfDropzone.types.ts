export type PdfDropzoneProps = {
  onFileSelect: (file: File) => void
  disabled?: boolean
  error?: string | null
}

export type DropAreaProps = {
  onFileSelect: (file: File) => void
  disabled: boolean
  /** Space-separated ids of elements describing the select button. */
  describedBy: string
  hintId: string
}

export type PrivacyNoticeProps = {
  id: string
}
