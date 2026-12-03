export type Metadata = {
  title?: string | { default?: string; template?: string };
  description?: string;
  applicationName?: string;
  [key: string]: unknown;
};

export type Viewport = {
  themeColor?: string;
  [key: string]: unknown;
};

export default {};
