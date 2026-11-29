'use client';
import { BlogPost } from "../types"
import Tag from "./tag"
import { useState } from "react";

export default function PostList({ posts }:{posts: BlogPost[] }) {
    const [activeTag, setActiveTag] = useState('All')

    const tags = [
    'All',
    ...new Set(posts.flatMap(post => post.tags.split(",").map(tag => tag.trim())))
    ];

    const filteredPosts = posts.filter((post) => {
        if (activeTag === 'All') return true
        return post.tags=== activeTag
    })

    return (
        <div className="">
            <div className="flex flex-col gap-2 p-2 mb-2">
                <h2>Filter By Topics</h2>
                <ul className="flex flex-row gap-2">
                    {tags.map(tag => (
                    <li key={tag}>
                        <Tag name={tag} active={activeTag === tag} onClick={() => setActiveTag(tag)} />
                    </li>
                    ))}
                </ul>
            </div>
            <ul className="flex flex-col gap-2 border p-2">
                {filteredPosts.map((post) => (
                    <li key={post.slug} className="p-2 w-full">
                        <article>
                            <time dateTime={post.date} className="bg-blue-500 p-1">{post.date}</time>
                            <h2 className="text-2xl">{post.title}</h2>
                            <p>{post.summary}...</p>
                            <a href={`/blog/${post.slug}`} className="underline">Read article</a>
                        </article>
                    </li>
                ))}
            </ul>
        </div>
        )
           
       
}