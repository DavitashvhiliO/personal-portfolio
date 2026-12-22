// Global type declarations for non-code assets imported by Vite.
declare module '*.svg' {
  const src: string;
  export default src;
}

declare module '*.webp' {
  const src: string;
  export default src;
}

declare module '*.pdf' {
  const src: string;
  export default src;
}

// Vite's import.meta.glob, eager form only (the full vite/client types would clash with the asset modules above)
interface ImportMeta {
  glob<T>(pattern: string, options: { eager: true; query?: string; import?: string }): Record<string, T>;
}
