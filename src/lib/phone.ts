export const DEFAULT_NAVBAR_PHONE = "+961 03 522 664";

/** Build a tel: href from a human-readable phone string */
export function phoneToTelHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, "");
  return cleaned ? `tel:${cleaned}` : `tel:${DEFAULT_NAVBAR_PHONE.replace(/[^\d+]/g, "")}`;
}
