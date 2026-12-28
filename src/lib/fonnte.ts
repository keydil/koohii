/**
 * Fonnte WhatsApp Auto-Notification Helper (Server-Only)
 * --------------------------------------------------------------------------
 * Sends automatic WhatsApp messages (with optional payment proof image URL)
 * to Javanica Admin & Customer right after a transaction is saved in Supabase.
 * Safe no-op when FONNTE_TOKEN is not yet configured.
 */

export function normalizeIndonesianWa(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  if (digits.startsWith("8")) return `62${digits}`;
  return digits;
}

export interface FonnteSendOptions {
  target: string;
  message: string;
  imageUrl?: string | null;
}

export async function sendFonnteWhatsApp({
  target,
  message,
  imageUrl,
}: FonnteSendOptions): Promise<{ sent: boolean; reason?: string }> {
  const token = process.env.FONNTE_TOKEN?.trim();
  const normalizedTarget = normalizeIndonesianWa(target);

  if (!token) {
    return { sent: false, reason: "FONNTE_TOKEN_NOT_CONFIGURED" };
  }
  if (!normalizedTarget) {
    return { sent: false, reason: "INVALID_TARGET" };
  }

  try {
    const form = new FormData();
    form.append("target", normalizedTarget);
    form.append("message", message);
    form.append("countryCode", "62");
    if (imageUrl) {
      form.append("url", imageUrl);
    }

    const res = await fetch("https://api.fonnte.com/send", {
      method: "POST",
      headers: {
        Authorization: token,
      },
      body: form,
    });

    const data = await res.json().catch(() => null);
    if (!res.ok || (data && data.status === false)) {
      return {
        sent: false,
        reason: data?.reason || `HTTP_${res.status}`,
      };
    }

    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      reason: err instanceof Error ? err.message : "NETWORK_ERROR",
    };
  }
}
