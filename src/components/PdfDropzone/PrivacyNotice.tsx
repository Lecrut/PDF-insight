import Alert from '@mui/material/Alert'
import type { PrivacyNoticeProps } from '@/types/components/pdfDropzone'

/** Tells the user that file content is sent to an external AI API. */
export function PrivacyNotice({ id }: PrivacyNoticeProps) {
  return (
    <Alert severity="info" id={id}>
      Treść wybranego pliku zostanie wysłana do zewnętrznego API AI (Google Gemini) w celu analizy.
      Nie przesyłaj dokumentów zawierających dane wrażliwe ani poufne.
    </Alert>
  )
}
