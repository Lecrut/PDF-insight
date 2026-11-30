import { useRef, useState, type ChangeEvent, type DragEvent } from 'react'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import UploadFileIcon from '@mui/icons-material/UploadFile'
import type { DropAreaProps } from '@/types/components/pdfDropzone'

export function DropArea({ onFileSelect, disabled, describedBy, hintId }: DropAreaProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  const selectFile = (file: File | undefined) => {
    if (file && !disabled) onFileSelect(file)
  }

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    selectFile(event.target.files?.[0])
    event.target.value = '' // allow re-selecting the same file
  }

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    if (!disabled) setIsDragging(true)
  }

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setIsDragging(false)
    selectFile(event.dataTransfer.files[0])
  }

  return (
    <Paper
      variant="outlined"
      onDragOver={handleDragOver}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      sx={{
        p: { xs: 3, sm: 5 },
        textAlign: 'center',
        borderStyle: 'dashed',
        borderWidth: 2,
        borderColor: isDragging ? 'primary.main' : 'divider',
        bgcolor: isDragging ? 'action.hover' : 'background.paper',
        opacity: disabled ? 0.6 : 1,
        transition: 'border-color 150ms, background-color 150ms',
      }}
    >
      <Stack spacing={2} sx={{ alignItems: 'center' }}>
        <UploadFileIcon sx={{ fontSize: 48, color: 'primary.main' }} aria-hidden />
        <Typography variant="h3" component="h2">
          Przeciągnij i upuść plik PDF
        </Typography>
        <Typography id={hintId} color="text.secondary">
          lub wybierz go z dysku. Tylko pliki PDF z warstwą tekstową, maks. 10 MB.
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => inputRef.current?.click()}
          disabled={disabled}
          aria-describedby={describedBy}
        >
          Wybierz plik PDF
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          hidden
          onChange={handleInputChange}
        />
      </Stack>
    </Paper>
  )
}
