import { ImageResponse } from 'next/og';
import { UI, isLang } from '@/data/content';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Farisy Ilman';

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const { hero } = UI[isLang(lang) ? lang : 'en'];
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, backgroundImage: 'linear-gradient(#f4f7f5, #e0f0e8)', color: '#18231f' }}>
        <div style={{ fontSize: 76, lineHeight: 1.1, letterSpacing: -2, display: 'flex' }}>{`${hero.greeting} ${hero.title}`}</div>
        <div style={{ fontSize: 36, display: 'flex' }}>
          <span style={{ background: '#0d7650', color: '#f4f9f6', padding: '10px 20px', borderRadius: 10 }}>Farisy Ilman</span>
        </div>
      </div>
    ),
    size,
  );
}
