import pool from "@/lib/db";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function POST(request) {
  const formData = await request.formData();
  const title = formData.get("title");
  const content = formData.get("content");

  await pool.query("INSERT INTO posts (title, content) VALUES ($1, $2)", [
    title,
    content,
  ]);

  revalidatePath("/posts");
  redirect("/posts");
}
