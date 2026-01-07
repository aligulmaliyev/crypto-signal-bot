/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string
  readonly VITE_BOT_USERNAME: string
  // daha çox env variables buraya əlavə et
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}