import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
   process.env.SUPABASE_URL || "https://placeholder.supabase.co",
    process.env.SUPABASE_ANON_KEY || "placeholder",
);

export async function POST(request) {
  const body = await request.json().catch(() => null);
  if (!body) return Response.json({ error: "Invalid request" }, { status: 400 });

  // The table's constraints validate these values
  const { error } = await supabase.from("requests").insert({
    name: body.name,
    email: body.email,
    service: body.service,
    website_type: body.websiteType,
    link: body.link || null,
    start_date: body.startDate,
    end_date: body.endDate,
  });

  if (error) {
    console.error(error);
    return Response.json({ error: "Could not save" }, { status: 500 });
  }
  return Response.json({ ok: true }, { status: 201 });
}