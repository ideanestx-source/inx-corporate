/**
 * Server-side form validation. Every form posts to a server action, and the action validates here before
 * anything is sent. Client-side `required` and `type="email"` are conveniences only; this is the check
 * that counts. Field specs are plain objects so the same spec drives the form's options and the server.
 */

export function isEmail(value: string): boolean {
  const v = value.trim();
  const at = v.indexOf("@");
  if (at < 1 || at !== v.lastIndexOf("@")) return false;
  const domain = v.slice(at + 1);
  return domain.includes(".") && !domain.startsWith(".") && !domain.endsWith(".") && !/\s/.test(v);
}

export function isUrl(value: string): boolean {
  try {
    const u = new URL(value.trim());
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

export type FieldRule = {
  label: string;
  required?: boolean;
  kind?: "text" | "email" | "url" | "date" | "number" | "long";
  max?: number;
  min?: number;
  /** Allowed values for a select. */
  oneOf?: readonly string[];
  /** Required only when another field has this value (e.g. budget only for a project enquiry). */
  requiredWhen?: { field: string; equals: string };
};

export type Spec = Record<string, FieldRule>;

export type Validated = {
  values: Record<string, string>;
  errors: Record<string, string>;
};

const DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Validates FormData against a spec. Returns trimmed values and one error message per failing field. */
export function validate(data: FormData, spec: Spec): Validated {
  const values: Record<string, string> = {};
  const errors: Record<string, string> = {};
  for (const [name, rule] of Object.entries(spec)) {
    const raw = data.get(name);
    // Strip control characters (keeping newlines and tabs in long text) before any other check.
    const clean =
      typeof raw === "string"
        ? raw.replace(
            rule.kind === "long"
              ? /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g
              : /[\u0000-\u001f\u007f]/g,
            "",
          )
        : "";
    const v = clean.trim();
    values[name] = v;
    const max = rule.max ?? (rule.kind === "long" ? 4000 : rule.kind === "url" ? 320 : 200);
    const label = rule.label.toLowerCase();
    if (!v) {
      const w = rule.requiredWhen;
      if (rule.required || (w && data.get(w.field) === w.equals))
        errors[name] = rule.oneOf
          ? `Select ${article(label)}${label}.`
          : `Enter ${article(label)}${label}.`;
      continue;
    }
    if (v.length > max) errors[name] = `${rule.label} must be ${max} characters or fewer.`;
    else if (rule.min && v.length < rule.min)
      errors[name] = `${rule.label} must be at least ${rule.min} characters.`;
    else if (rule.kind === "email" && !isEmail(v))
      errors[name] = "Enter an email address in the format name@company.com.";
    else if (rule.kind === "url" && !isUrl(v))
      errors[name] = "Enter a full web address, starting with https://.";
    else if (rule.kind === "date" && !DATE.test(v)) errors[name] = "Enter a valid date.";
    else if (rule.kind === "number" && !/^\d{1,3}$/.test(v)) errors[name] = "Enter a whole number.";
    else if (rule.oneOf && !rule.oneOf.includes(v))
      errors[name] = `Select ${article(label)}${label}.`;
  }
  return { values, errors };
}

function article(label: string) {
  return /^[aeiou]/i.test(label) ? "an " : "a ";
}
