import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/content/blog";

export function BlogCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} prefetch={false} className="group block rounded-[20px] bg-white p-2 transition-shadow duration-300 hover:shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)]">
      <div className="relative aspect-[432/280] w-full overflow-hidden rounded-[14px]">
        <Image src={post.cover} alt={post.title} fill sizes="(max-width: 768px) 100vw, 440px" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
      </div>
      <p className="t-h5 truncate px-6 pb-6 pt-6 text-ink">{post.title}</p>
    </Link>
  );
}
