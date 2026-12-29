import { serverClient, fail, input } from "../../../lib/server";
export async function POST(req) {
  const form = await input(req).catch(() => null);
  if (!form) return fail("Invalid message.");
  const { name, email, phone, message } = Object.fromEntries(
    ["name", "email", "phone", "message"].map((k) => [
      k,
      typeof form[k] === "string" ? form[k].trim() : "",
    ]),
  );
  if (
    !name ||
    name.length > 150 ||
    !message ||
    message.length > 5000 ||
    phone.length > 40 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  )
    return fail("Enter a name, valid email and message.");
  try {
    const { error } = await serverClient(true)
      .from("contact_messages")
      .insert({ name, email, phone, message });
    if (error)
      return fail("Your message could not be saved. Please try again.", 503);
    return Response.json({ ok: true });
  } catch {
    return fail("Contact service is unavailable. Please try again later.", 503);
  }
}
