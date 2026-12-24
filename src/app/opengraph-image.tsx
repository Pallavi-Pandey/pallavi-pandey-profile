import { ImageResponse } from 'next/og';

export const alt = 'Pallavi Pandey — Full Stack Engineer & Data Scientist';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Link-preview card shown when the site is shared on LinkedIn, X, Slack, etc.
export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    padding: '80px',
                    background: 'linear-gradient(135deg, #0a0a0a 0%, #1c1c1c 60%, #2e2e2e 100%)',
                    color: '#e6e6e6',
                }}
            >
                <div style={{ display: 'flex', fontSize: 28, color: '#8a8a8a', letterSpacing: 4 }}>
                    PALLAVIPANDEY.VERCEL.APP
                </div>
                <div style={{ display: 'flex', fontSize: 96, fontWeight: 700, marginTop: 24, color: '#ffffff' }}>
                    Pallavi Pandey
                </div>
                <div style={{ display: 'flex', fontSize: 40, marginTop: 16, color: '#a3a3a3' }}>
                    Full Stack Engineer · Generative AI · Data Systems
                </div>
                <div style={{ display: 'flex', fontSize: 28, marginTop: 48, color: '#7a7a7a' }}>
                    IIT Madras Data Science graduate
                </div>
            </div>
        ),
        { ...size }
    );
}
