import { PdfDropzone } from '@/components/PdfDropzone/PdfDropzone'
import { isBusy } from '@/lib/flow/isBusy'
import { useAnalysisStore } from '@/stores/analysisStore'

/** Connects the dropzone to the analysis store. */
export function UploadContainer() {
  const busy = useAnalysisStore((s) => isBusy(s.flow))
  const start = useAnalysisStore((s) => s.start)

  return <PdfDropzone onFileSelect={(file) => void start(file)} disabled={busy} />
}
