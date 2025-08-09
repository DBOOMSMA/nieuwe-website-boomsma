import Link from 'next/link'
import { useMemo, useState } from 'react'
import { getAllPosts } from '@/lib/posts'

export async function getStaticProps(){
  const posts = getAllPosts().map(p => ({
    slug: p.slug, meta: p.meta
  }));
  return { props: { posts } };
}

export default function Home({ posts }){
  const [q, setQ] = useState('');
  const [type, setType] = useState('');
  const [tags, setTags] = useState([]);

  const allTags = useMemo(() => {
    const s = new Set();
    posts.forEach(p => (p.meta.tags||[]).forEach(t => s.add(t)));
    return Array.from(s).sort();
  }, [posts]);

  const filtered = useMemo(() => {
    return posts.filter(p => {
      const t = (p.meta.tags||[]).map(x=>x.toLowerCase());
      const mq = !q || (p.meta.title||'').toLowerCase().includes(q.toLowerCase()) || (p.meta.excerpt||'').toLowerCase().includes(q.toLowerCase()) || t.some(x => x.includes(q.toLowerCase()));
      const mt = !type || p.meta.type === type;
      const mtags = tags.length===0 || tags.every(tg => (p.meta.tags||[]).includes(tg));
      return mq && mt && mtags;
    });
  }, [q, type, tags]);

  const toggleTag = (tg)=> setTags(prev => prev.includes(tg) ? prev.filter(x=>x!==tg) : [...prev, tg]);

  return (
    <div>
      <header className="header">
        <nav className="nav container">
          <div className="brand">Diederik Boomsma</div>
          <div style={{marginLeft:'auto', display:'flex', gap:'.8rem'}}>
            <a href="#artikelen">Artikelen</a>
            <a href="/admin">Admin</a>
            <a href="#over">Over</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
        <div className="hero container">
          <h1>Essays, interviews en ideeën</h1>
          <p>Een publicatie-archief in klassieke stijl met korenblauw accent. Beheer content via het CMS.</p>
        </div>
      </header>

      <main className="container">
        <div className="card" style={{marginBottom:'1rem'}}>
          <div className="search">
            <input placeholder="Zoek op titel, samenvatting of tag..." value={q} onChange={e=>setQ(e.target.value)} />
            <select value={type} onChange={e=>setType(e.target.value)}>
              <option value="">Alle types</option>
              <option>Artikel</option>
              <option>Interview</option>
            </select>
            {(q || type || tags.length>0) && (
              <button className="btn" onClick={()=>{setQ('');setType('');setTags([])}}>Wis</button>
            )}
          </div>
          <div style={{marginTop:'.5rem'}}>
            {allTags.map(tg => (
              <button key={tg} className="badge" onClick={()=>toggleTag(tg)} style={{borderColor: tags.includes(tg)? 'var(--korenblauw)' : 'var(--rand)', color: tags.includes(tg)? 'var(--korenblauw-dark)' : 'inherit'}}>{tg}</button>
            ))}
          </div>
        </div>

        <section id="artikelen" className="grid postlist">
          {filtered.map(p => (
            <Link key={p.slug} href={`/posts/${p.slug}`}>
              <div className="card" style={{cursor:'pointer'}}>
                <div><time>{new Date(p.meta.date).toLocaleDateString('nl-NL')}</time> · <span className="badge">{p.meta.type}</span></div>
                <h3 className="kop">{p.meta.title}</h3>
                <p style={{color:'#374151', marginTop:'.25rem'}}>{p.meta.excerpt}</p>
                <div style={{marginTop:'.5rem'}}>{(p.meta.tags||[]).map(t => <span key={t} className="badge">{t}</span>)}</div>
              </div>
            </Link>
          ))}
        </section>

        <section id="over" style={{marginTop:'2rem'}}>
          <div className="card">
            <h2 className="kop">Over</h2>
            <p>Korte bio hier. Pas dit aan in <code>pages/index.js</code> of maak er een aparte pagina van.</p>
          </div>
        </section>

        <section id="contact" style={{marginTop:'1rem'}}>
          <div className="card">
            <h2 className="kop">Contact</h2>
            <p>E-mail: <a href="mailto:diederik.boomsma@gmail.com">diederik.boomsma@gmail.com</a> · LinkedIn/GitHub links hier.</p>
          </div>
        </section>
      </main>

      <footer className="footer">© {new Date().getFullYear()} Diederik Boomsma — Alle rechten voorbehouden.</footer>
    </div>
  )
}
