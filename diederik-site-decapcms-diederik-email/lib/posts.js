import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';

const postsDir = path.join(process.cwd(), 'content', 'posts');

export function getAllSlugs(){
  return fs.readdirSync(postsDir)
   .filter(fn => fn.endsWith('.md') || fn.endsWith('.mdx'))
   .map(fn => fn.replace(/\.(md|mdx)$/, ''));
}

export function getPostBySlug(slug){
  const fullPath = path.join(postsDir, slug + '.md');
  const file = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(file);
  const html = marked.parse(content);
  return { slug, meta: data, html };
}

export function getAllPosts(){
  const slugs = getAllSlugs();
  const posts = slugs.map(s => getPostBySlug(s));
  return posts.sort((a,b) => (a.meta.date < b.meta.date ? 1 : -1));
}
