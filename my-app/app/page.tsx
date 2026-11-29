import fs from "node:fs";
import path from "node:path";
import { BlogPost } from './types'
import { parseMarkdown } from "./helpers";
import { ThemeToggle } from "./components/themeToggle"; 
import TagList from "./components/tagList";
import PostList from "./components/postList";
import Link from 'next/link';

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

function filterPosts(posts: BlogPost[], filter: string): BlogPost[] {
  const result = posts.filter((post) => post.tags === filter);
  return result
}

export default function Home() {
  const posts = getPosts();

  return (
          <main>
            <div>
                <p>
                  Welcome to my blog, i'll be applying to tech jobs and aiming for a promotion this year so expect a lot of posts from me.
                  I'll be building this as i go to keep sharp. 
                </p>
            </div>
          </main>
          );
}
