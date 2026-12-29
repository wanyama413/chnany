import { serverClient, fail, input } from "../../../lib/server";
export async function POST(req) {
  const fields = await input(req).catch(() => null);
  let email =
    typeof fields?.username === "string"
      ? fields.username.trim().toLowerCase()
      : "";
  const password = fields?.password;
  if (
    !email ||
    email.length > 254 ||
    typeof password !== "string" ||
    !password ||
    password.length > 4096
  )
    return fail("Enter your username and password.");
  const invalid = () => fail("Incorrect username or password.", 401);
  try {
    if (!email.includes("@")) {
      const admin = serverClient(true);
      const { data } = await admin
        .from("member_usernames")
        .select("user_id")
        .eq("username", email)
        .maybeSingle();
      if (!data) return invalid();
      const result = await admin.auth.admin.getUserById(data.user_id);
      email = result.data.user?.email;
      if (!email) return invalid();
    }
    const { data, error } = await serverClient().auth.signInWithPassword({
      email,
      password,
    });
    if (error || !data.session) return invalid();
    const { access_token, refresh_token } = data.session;
    return Response.json(
      { access_token, refresh_token },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return fail("Member access is unavailable. Please try again later.", 503);
  }
}
