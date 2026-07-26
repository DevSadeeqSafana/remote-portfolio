import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#020617',
        }}
      >
        <span
          style={{
            fontSize: 100,
            fontWeight: 700,
            fontFamily: 'sans-serif',
            backgroundImage: 'linear-gradient(135deg, #0ea5e9, #38bdf8)',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          S.
        </span>
      </div>
    ),
    { ...size }
  );
}
