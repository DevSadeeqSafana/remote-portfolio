import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 8,
          background: '#020617',
        }}
      >
        <span
          style={{
            fontSize: 22,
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
