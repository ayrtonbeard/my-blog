import pool from "@/lib/db";
import Link from "next/link";

export default async function PostsPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const order = resolvedSearchParams?.order === "asc" ? "ASC" : "DESC";

  const { rows: posts } = await pool.query(
    `SELECT * FROM posts ORDER BY created_at ${order}`,
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">All Posts</h1>
        <div className="flex gap-2 text-sm">
          <Link
            href="?order=desc"
            className="px-3 py-1 rounded-full border border-gray-300 hover:bg-gray-100 transition"
          >
            Newest
          </Link>
          <Link
            href="?order=asc"
            className="px-3 py-1 rounded-full border border-gray-300 hover:bg-gray-100 transition"
          >
            Oldest
          </Link>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <Link href={`/posts/${post.id}`} key={post.id}>
            <div className="bg-white rounded-xl border border-gray-200 px-6 py-5 hover:shadow-md transition">
              <h2 className="text-xl font-semibold">{post.title}</h2>
              <p className="text-sm text-gray-400 mt-1">
                {new Date(post.created_at).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
