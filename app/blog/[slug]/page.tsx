"use client";

import { notFound } from "next/navigation";
import { AIRevolutionizingMarketsPost } from "@/app/components/blog-posts/how-ai-is-revolutionizing-financial-markets-in-2025";

export type BlogPost = {
  title: string;
  component: (() => JSX.Element) | null;
  description: string;
  date: string;
  author: string;
};

export type BlogPosts = {
  [key: string]: BlogPost;
};

export default function BlogPost({ params }: { params: { slug: string } }) {
  // Check if the slug matches our blog post
  if (params.slug === "how-ai-is-revolutionizing-financial-markets-in-2025") {
    return (
      <article className="max-w-4xl mx-auto px-6 py-24">
        <AIRevolutionizingMarketsPost />
      </article>
    );
  }

  // If slug doesn't match any known blog posts, return 404
  return notFound();
}
