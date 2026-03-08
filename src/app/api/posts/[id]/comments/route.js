import pool from "@/lib/db";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function POST(request, context) {
  const { id } = await context.params;

  const formData = await request.formData();
  const author = formData.get("author");
  const body = formData.get("body");

  await pool.query(
    "INSERT INTO comments (post_id, author, body) VALUES ($1, $2, $3)",
    [id, author, body],
  );

  revalidatePath(`/posts/${id}`);
  redirect(`/posts/${id}`);
}
