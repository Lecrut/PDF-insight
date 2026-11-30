import { useId } from 'react'
import Alert from '@mui/material/Alert'
import Stack from '@mui/material/Stack'
import { DropArea } from './DropArea'
import type { PdfDropzoneProps } from '@/types/components/pdfDropzone'
import { PrivacyNotice } from './PrivacyNotice'

export function PdfDropzone({ onFileSelect, disabled = false, error = null }: PdfDropzoneProps) {
  const hintId = useId()
  const privacyId = useId()

  return (
    <Stack spacing={2}>
      <DropArea
        onFileSelect={onFileSelect}
        disabled={disabled}
        hintId={hintId}
        describedBy={`${hintId} ${privacyId}`}
      />
      <PrivacyNotice id={privacyId} />
      {error && (
        <Alert severity="error" role="alert">
          {error}
        </Alert>
      )}
    </Stack>
  )
}
