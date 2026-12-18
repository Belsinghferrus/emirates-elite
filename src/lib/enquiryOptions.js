import { getTranslations } from "next-intl/server";
import { SERVICES } from "@/content/services";

export async function getEnquiryOptions() {
  const tf = await getTranslations("Form");
  const ts = await getTranslations("Services");
  return [
    ...SERVICES.map((s) => ({ value: s.slug, label: ts(`${s.slug}.name`) })),
    { value: "membership", label: tf("extra.membership") },
    { value: "careers", label: tf("extra.careers") },
    { value: "other", label: tf("extra.other") },
  ];
}