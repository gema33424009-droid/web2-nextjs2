'use client';

import Link from 'next/link';

const articles: { [key: string]: { title: string; content: string } } = {
  'intro-nextjs': {
    title: 'Pengenalan Next.js',
    content: 'Next.js adalah framework React yang powerful untuk membangun aplikasi web modern dengan SSR, SSG, dan API routes terintegrasi.'
  },
  'routing-nextjs': {
    title: 'Memahami Routing di Next.js',
    content: 'Routing di Next.js sangat sederhana: struktur folder = struktur URL. Dynamic routes menggunakan [bracket]. Private folders menggunakan underscore.'
  },
  'api-routes': {
    title: 'API Routes di Next.js',
    content: 'API Routes memungkinkan membuat backend langsung dalam project Next.js. File app/api/route.ts menjadi endpoint API yang powerful.'
  }
};

export default function ArticleDetailPage({ 
  params 
}: { 
  params: { slug: string } 
}) {
  const article = articles[params.slug];
  
  if (!article) {
    return (
      <div style={{ maxWidth: '600px', margin: '2rem auto', padding: '0 1rem' }}>
        <h1>❌ Artikel Tidak Ditemukan</h1>
        <Link href="/blog">← Kembali ke Blog</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '600px', margin: '2rem auto', padding: '0 1rem' }}>
      <Link href="/blog" style={{ fontSize: '1.1rem' }}>← Kembali ke Blog</Link>
      
      <div style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '8px',
        marginTop: '2rem',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <h1>{article.title}</h1>
        <p style={{ lineHeight: '1.8' }}>
          {article.content}
        </p>
      </div>
    </div>
  );
}