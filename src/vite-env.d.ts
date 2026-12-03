/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly NEXT_PUBLIC_SUPABASE_URL?: string;
  readonly NEXT_PUBLIC_SUPABASE_ANON_KEY?: string;
  readonly NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?: string;
  readonly NEXT_PUBLIC_APP_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module "next" {
  export type Metadata = {
    title?: string | { default?: string; template?: string };
    description?: string;
    applicationName?: string;
    [key: string]: unknown;
  };
  export type Viewport = Record<string, unknown>;
}
