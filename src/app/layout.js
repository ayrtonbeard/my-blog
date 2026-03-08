import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "My Blog",
  description: "A simple blog",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 min-h-screen">
        <nav className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="max-w-2xl mx-auto flex justify-between items-center">
            <Link href="/posts" className="text-xl font-bold tracking-tight">
              Blogger
            </Link>
            <Link
              href="/posts/new"
              className="bg-black text-white text-sm px-4 py-2 rounded-full hover:bg-gray-800 transition"
            >
              + New Post
            </Link>
          </div>
        </nav>
        <main className="max-w-2xl mx-auto px-6 py-10">{children}</main>
      </body>
    </html>
  );
}
