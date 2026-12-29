import { ImageResponse } from 'next/og';

/** The picture shown when a page is shared: a small label, a large title and an optional line below it. */
export function shareImage(label: string, title: string, size: { width: number; height: number }, line?: string) {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: '#0e0f11', color: '#f4f5f7' }}>
        <div style={{ fontSize: 36, color: '#d5dae1' }}>{label}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 92, lineHeight: 1.05, display: 'flex' }}>{title}</div>
          {line && <div style={{ fontSize: 44, lineHeight: 1.3, color: '#a0a5ad', display: 'flex' }}>{line}</div>}
        </div>
      </div>
    ),
    size,
  );
}
