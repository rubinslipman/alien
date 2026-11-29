import fs from "node:fs";
import path from "node:path";
import { BlogPost } from '../types'
import { parseMarkdown } from "../helpers";
import PostList from "../components/postList";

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
    <main className="w-full">
      <section>
        <div className="flex flex-col p-2">
            <h1 className="text-4xl">Blog Posts</h1>
            <p className="">Checkout out some of my writings!</p>
        </div>
        <PostList posts={posts}/>
      </section>
          
    </main>
  );
}
