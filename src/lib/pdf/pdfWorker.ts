import { GlobalWorkerOptions } from 'pdfjs-dist'
// `?url` lets Vite emit the worker as an asset and prefix it with `base` (GitHub Pages safe).
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

/** Points pdf.js at its worker. Imported for its side effect. */
GlobalWorkerOptions.workerSrc = workerUrl
