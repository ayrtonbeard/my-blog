import pool from "@/lib/db";

export default async function PostPage({ params }) {
  const { id } = await params;

  const { rows: postRows } = await pool.query(
    "SELECT * FROM posts WHERE id = $1",
    [id],
  );

  const { rows: comments } = await pool.query(
    "SELECT * FROM comments WHERE post_id = $1",
    [id],
  );

  const post = postRows[0];

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-2">{post?.title}</h1>
        <p className="text-sm text-gray-400 mb-6">
          {post?.created_at &&
            new Date(post.created_at).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
        </p>
        <p className="text-gray-700 leading-relaxed text-lg">{post?.content}</p>
      </div>

      <form action={`/api/posts/${id}`} method="POST" className="mb-12">
        <input type="hidden" name="_method" value="DELETE" />
        <button
          type="submit"
          className="text-sm text-red-500 hover:text-red-700 transition"
        >
          Delete post
        </button>
      </form>

      <div className="border-t border-gray-200 pt-8 mb-10">
        <h2 className="text-xl font-bold mb-6">
          {comments.length} {comments.length === 1 ? "Comment" : "Comments"}
        </h2>
        <div className="flex flex-col gap-4">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="bg-white border border-gray-200 rounded-xl px-5 py-4"
            >
              <p className="font-semibold text-sm mb-1">{comment.author}</p>
              <p className="text-gray-600 text-sm">{comment.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-200 pt-8">
        <h3 className="text-lg font-bold mb-4">Leave a Comment</h3>
        <form
          action={`/api/posts/${id}/comments`}
          method="POST"
          className="flex flex-col gap-3"
        >
          <input
            name="author"
            placeholder="Your name"
            required
            className="border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
          />
          <textarea
            name="body"
            placeholder="Your comment..."
            required
            rows={4}
            className="border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black resize-none"
          />
          <button
            type="submit"
            className="bg-black text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition self-end"
          >
            Post Comment
          </button>
        </form>
      </div>
    </div>
  );
}
