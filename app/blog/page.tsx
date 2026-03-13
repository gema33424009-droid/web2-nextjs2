'use client';

import Link from 'next/link';

export default function BlogPage() {
  const articles = [
    { id: 1, slug: 'intro-nextjs', title: 'Pengenalan Next.js' },
    { id: 2, slug: 'routing-nextjs', title: 'Memahami Routing di Next.js' },
    { id: 3, slug: 'api-routes', title: 'API Routes di Next.js' },
  ];

  return (
    <div style={{ maxWidth: '600px', margin: '2rem auto', padding: '0 1rem' }}>
      <h1>📝 Blog</h1>
      <p>Daftar artikel kami:</p>
      
      {articles.map((article) => (
        <div key={article.id} style={{
          backgroundColor: 'white',
          padding: '1.5rem',
          marginTop: '1.5rem',
          borderRadius: '6px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          borderLeft: '4px solid #0070f3'
        }}>
          <Link href={`/blog/${article.slug}`} style={{ textDecoration: 'none' }}>
            <h2 style={{ color: '#0070f3', margin: '0 0 0.5rem 0' }}>
              {article.title} →
            </h2>
          </Link>
          <p style={{ color: '#666', margin: 0 }}>Klik untuk membaca selengkapnya</p>
        </div>
      ))}
    </div>
  );
}