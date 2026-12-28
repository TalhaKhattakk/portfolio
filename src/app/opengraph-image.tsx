import { ImageResponse } from 'next/og';
import { site } from '@/content/site';

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: '#0e0f11', color: '#f4f5f7' }}>
        <div style={{ fontSize: 36, color: '#d5dae1' }}>{site.name}</div>
        <div style={{ fontSize: 92, lineHeight: 1.05, display: 'flex' }}>Websites and apps, built start to finish.</div>
      </div>
    ),
    size,
  );
}
