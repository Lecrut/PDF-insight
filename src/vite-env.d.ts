/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL of the API proxy, e.g. https://pdf-insight-api-proxy.<account>.workers.dev */
  readonly VITE_API_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
