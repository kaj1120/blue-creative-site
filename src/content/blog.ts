import posts from "./blog-posts.json";

export type Post = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  cover: string;
  coverW: number;
  coverH: number;
  body: string;
};

export const blogPosts: Post[] = posts as Post[];

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export const blogIntro = {
  lead: "Design is more than just aesthetics—it’s a business strategy. Here, we share our latest thinking on ",
  bold1: "brand identity",
  mid1: ", ",
  bold2: "digital experiences",
  mid2: ", and ",
  bold3: "market growth",
  tail: ". Whether you are a startup entering the US market or an established brand looking to scale, find the clarity you need to move forward.",
};
