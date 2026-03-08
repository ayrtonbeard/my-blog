export default function NewPostPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Create a New Post</h1>
      <form action="/api/posts" method="POST" className="flex flex-col gap-4">
        <input
          name="title"
          placeholder="Post title"
          required
          className="border border-gray-200 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-black"
        />
        <textarea
          name="content"
          placeholder="Write your post..."
          required
          rows={8}
          className="border border-gray-200 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-black resize-none"
        />
        <button
          type="submit"
          className="bg-black text-white px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition self-end"
        >
          Publish Post
        </button>
      </form>
    </div>
  );
}
