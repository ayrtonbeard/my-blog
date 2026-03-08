import pool from "@/lib/db";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function POST(request, context) {
  const { id } = await context.params;

  const formData = await request.formData();
  const method = formData.get("_method");

  if (method === "DELETE") {
    await pool.query("DELETE FROM posts WHERE id = $1", [id]);
    revalidatePath("/posts");
    redirect("/posts");
  }
}
