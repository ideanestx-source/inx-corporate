import "server-only";
import type { Attachment } from "./delivery";

/**
 * CV upload check for the careers form. Accepts PDF, DOC or DOCX up to 5 MB. The file type is confirmed
 * from its first bytes (not only the name or the browser's MIME type). The file is never written to disk:
 * it is attached to the application email and then discarded.
 */

export const CV_MAX_BYTES = 5 * 1024 * 1024;
export const CV_ACCEPT = ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

const SIGNATURES: { ext: string; bytes: number[] }[] = [
  { ext: "pdf", bytes: [0x25, 0x50, 0x44, 0x46] }, // %PDF
  { ext: "doc", bytes: [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1] }, // OLE2 compound file
  { ext: "docx", bytes: [0x50, 0x4b, 0x03, 0x04] }, // ZIP container
];

export async function checkCv(
  file: File,
): Promise<{ ok: true; attachment: Attachment } | { ok: false; error: string }> {
  if (file.size > CV_MAX_BYTES) return { ok: false, error: "The CV must be 5 MB or smaller." };
  const ext = file.name.toLowerCase().split(".").pop() ?? "";
  const sig = SIGNATURES.find((s) => s.ext === ext);
  if (!sig) return { ok: false, error: "Upload the CV as a PDF, DOC or DOCX file." };
  const buf = Buffer.from(await file.arrayBuffer());
  if (!sig.bytes.every((b, i) => buf[i] === b)) {
    return { ok: false, error: "The file does not look like a valid PDF, DOC or DOCX document." };
  }
  if (ext === "docx" && !buf.includes(Buffer.from("word/"))) {
    return { ok: false, error: "The file does not look like a valid DOCX document." };
  }
  const safeName = "cv-" + Date.now() + "." + ext;
  return { ok: true, attachment: { filename: safeName, content: buf.toString("base64") } };
}
