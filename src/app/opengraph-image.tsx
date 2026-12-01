import { ImageResponse } from 'next/og';

// Generated placeholder social card. TODO(Cesar): to use your own image, delete
// this file and twitter-image.tsx, then add src/app/opengraph-image.png (1200x630).
export const alt = 'Cesar Melchor: custom business software and workflow automation, Los Angeles';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #f0f9ff 0%, #ffffff 50%, #fdf4ff 100%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 16,
              background: 'linear-gradient(90deg, #0284c7, #c026d3)',
              color: 'white',
              fontSize: 32,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 20,
            }}
          >
            CM
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, color: '#262626' }}>Cesar Melchor</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 68, fontWeight: 800, color: '#0c4a6e', lineHeight: 1.1, marginBottom: 24 }}>
            Custom business software and workflow automation
          </div>
          <div style={{ fontSize: 32, color: '#404040', lineHeight: 1.35 }}>
            Replace paper forms, spreadsheets, and manual data entry with simple apps your team will actually use.
          </div>
        </div>
        <div style={{ fontSize: 26, color: '#0369a1', fontWeight: 600 }}>
          cesarmelchor.me · Los Angeles &amp; remote
        </div>
      </div>
    ),
    size
  );
}
