"use server";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[0-9\s().-]{7,20}$/;

export async function submitEnquiry(_prev, formData) {
  const get = (k) => String(formData.get(k) ?? "").trim();
  const values = {
    service: get("service"),
    name: get("name"),
    phone: get("phone"),
    email: get("email"),
    location: get("location"),
    message: get("message"),
    locale: get("locale"),
  };

  // Honeypot: bots fill hidden fields. Pretend it worked.
  if (get("company")) return { status: "success" };

  const errors = {};
  if (!values.service) errors.service = "required";
  if (!values.name) errors.name = "required";
  if (!values.phone) errors.phone = "required";
  else if (!PHONE.test(values.phone)) errors.phone = "phone";
  if (!values.email) errors.email = "required";
  else if (!EMAIL.test(values.email)) errors.email = "email";

  if (Object.keys(errors).length) return { status: "error", errors, values };

  // Apps Script hookup (last step): set APPS_SCRIPT_URL and this starts sending
  const endpoint = process.env.APPS_SCRIPT_URL;
  if (!endpoint) {
    console.info("[enquiry] APPS_SCRIPT_URL not set yet. Received:", values);
    return { status: "success" };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, submittedAt: new Date().toISOString() }),
    });
    if (!res.ok) throw new Error(`Apps Script responded ${res.status}`);
    return { status: "success" };
  } catch (err) {
    console.error("[enquiry]", err);
    return { status: "error", errors: { form: "failed" }, values };
  }
}