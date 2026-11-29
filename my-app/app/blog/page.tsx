import fs from "node:fs";
import path from "node:path";
import { BlogPost } from '../types'
import { parseMarkdown } from "../helpers";

function getPosts(): BlogPost[] {
  const postsDirectory = path.join(process.cwd(), "app", "blog", "posts");

  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const files = fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".md"))
    .sort();
  return files
    .map((file) => parseMarkdown(path.join(postsDirectory, file)))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export default function Page() {
  const posts = getPosts();

  return (
    <main>
      <section>
        <div className="flex flex-col p-2">
            <h1 className="text-4xl">Blog Posts</h1>
            <p className="">Checkout out some of my writings!</p>
        </div>
      
        <ul className="flex flex-col gap-2 border p-2">
          {posts.map((post) => (
            <li key={post.slug} className="p-2">
              <article>
                <time dateTime={post.date} className="bg-blue-500 p-1">{post.date}</time>
                <h2 className="text-2xl">{post.title}</h2>
                <p>{post.summary}...</p>
                <a href={`/blog/${post.slug}`} className="underline">Read article</a>
              </article>
            </li>
          ))}
        </ul>
      </section>
          
    </main>
  );
}
