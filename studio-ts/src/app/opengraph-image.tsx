import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'Tidal Point Partners: business brokerage in Southeastern New England'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// The image renderer can't read Tailwind tokens, so the design-system values
// are repeated here: ink, cranberry light, soft white (on-dark).
const ink = '#1F2A2E'
const cranberryLight = '#E8B4A8'
const onDark = '#D8DEDA'

async function loadLibreFranklin() {
  try {
    // A generic User-Agent gets a plain TrueType link, which the renderer accepts.
    const css = await fetch(
      'https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@700&display=swap',
    ).then((res) => res.text())
    const ttfUrl = css.match(/src: url\((.+?)\) format\('truetype'\)/)?.[1]
    if (!ttfUrl) return null
    return await fetch(ttfUrl).then((res) => res.arrayBuffer())
  } catch {
    return null
  }
}

export default async function Image() {
  const [logo, heading] = await Promise.all([
    readFile(path.join(process.cwd(), 'public/logo-wordmark-dark.svg')),
    loadLibreFranklin(),
  ])
  const logoSrc = `data:image/svg+xml;base64,${logo.toString('base64')}`
  const headingFont = heading ? 'Libre Franklin' : 'Arial, sans-serif'

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: ink,
          padding: '64px 72px',
        }}
      >
        <img src={logoSrc} alt="" width={236} height={48} />

        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 80, maxWidth: 960 }}>
          <span style={{ fontFamily: 'Arial, sans-serif', fontSize: 22, fontWeight: 600, color: cranberryLight }}>
            Business brokerage · Southeastern New England
          </span>
          <span
            style={{
              fontFamily: headingFont,
              fontSize: 58,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -1,
              color: '#FFFFFF',
              marginTop: 22,
            }}
          >
            Get paid for what your business can become, not just what it earned last year.
          </span>
        </div>

        <div style={{ display: 'flex', flex: 1, alignItems: 'flex-end' }}>
          <span style={{ fontFamily: 'Arial, sans-serif', fontSize: 22, color: onDark }}>
            tidalpointpartners.com · (774) 203-4525
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: heading ? [{ name: 'Libre Franklin', data: heading, weight: 700, style: 'normal' }] : undefined,
    },
  )
}
