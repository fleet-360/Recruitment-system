import path from "node:path";

// Outside /public on purpose — files are only served by /api/files/[id] after a permission check.
export const uploadRoot = () => path.resolve(process.env.UPLOAD_DIR ?? "./uploads");

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

export const mimeByExt: Record<string, string> = {
  ".pdf": "application/pdf",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
};

// Hebrew error for the form, or null when the upload is acceptable.
export function uploadError(file: { name: string; size: number }): string | null {
  if (file.size === 0) return "לא נבחר קובץ";
  if (file.size > MAX_UPLOAD_BYTES) return "הקובץ גדול מ-10MB";
  if (!mimeByExt[path.extname(file.name).toLowerCase()]) return "סוג קובץ לא נתמך (PDF, Word או תמונה)";
  return null;
}
