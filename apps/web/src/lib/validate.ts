/** Light client-side email check. The server re-validates in phase 7. */
export function isEmail(value: string): boolean {
  const v = value.trim();
  const at = v.indexOf("@");
  if (at < 1 || at !== v.lastIndexOf("@")) return false;
  const domain = v.slice(at + 1);
  return domain.includes(".") && !domain.startsWith(".") && !domain.endsWith(".") && !/\s/.test(v);
}
