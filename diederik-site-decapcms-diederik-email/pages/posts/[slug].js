import Head from 'next/head'
import Link from 'next/link'
import { getAllSlugs, getPostBySlug } from '@/lib/posts'

export async function getStaticPaths(){
  const slugs = getAllSlugs();
  return { paths: slugs.map(s => ({ params: { slug: s } })), fallback: false };
}

export async function getStaticProps({ params }){
  const { slug } = params;
  const post = getPostBySlug(slug);
  return { props: { post } };
}

export default function PostPage({ post }){
  const { meta, html } = post;
  return (
    <div>
      <Head>
        <title>{meta.title} — Diederik Boomsma</title>
        <meta name="description" content={meta.excerpt || ''} />
      </Head>
      <div className="header">
        <nav className="nav container">
          <Link href="/" className="brand">← Terug</Link>
          <div style={{marginLeft:'auto'}}><span>{meta.type}</span></div>
        </nav>
      </div>
      <main className="container">
        <article className="prose card">
          <header>
            <p><time>{new Date(meta.date).toLocaleDateString('nl-NL')}</time></p>
            <h1 className="kop" style={{marginTop:'.2rem'}}>{meta.title}</h1>
            <p style={{color:'#374151'}}>{meta.excerpt}</p>
            <div>{(meta.tags||[]).map(t => <span key={t} className="badge">{t}</span>)}</div>
          </header>
          <div style={{marginTop:'1rem'}} dangerouslySetInnerHTML={{__html: html}} />
        </article>
      </main>
      <footer className="footer">© {new Date().getFullYear()} Diederik Boomsma</footer>
    </div>
  )
}
