export type Locale = "en" | "tok";

export const localePaths = [
  { params: { lang: undefined } },
  { params: { lang: "tok" } },
];

export function localizedPaths(pathname: string): Record<Locale, string> {
  const path = pathname.replace(/^\/tok(?=\/|$)/, "") || "/";
  return { en: path, tok: `/tok${path}` };
}
