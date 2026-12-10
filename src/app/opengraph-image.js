import { ImageResponse } from 'next/og'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

export const alt = 'BEĨ Educação — Formação Aprendendo a Lidar com Dinheiro, Módulo 4'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  const logo = readFileSync(join(process.cwd(), 'public', 'logo_white.png'))
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`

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
          // rampa azul -> verde da BEI, a mesma dos cards do site
          backgroundImage: 'linear-gradient(135deg, #1d4ed8 0%, #0b6ea8 45%, #0d8a7a 72%, #22c55e 100%)',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <img src={logoSrc} height={86} style={{ objectFit: 'contain' }} alt="" />
          <div
            style={{
              display: 'flex',
              padding: '12px 28px',
              borderRadius: 999,
              border: '2px solid rgba(255,255,255,0.55)',
              color: '#ffffff',
              fontSize: 30,
              fontWeight: 600,
              letterSpacing: 1,
            }}
          >
            MÓDULO 4
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', color: 'rgba(255,255,255,0.82)', fontSize: 32, letterSpacing: 2 }}>
            CURSO DE FORMAÇÃO
          </div>
          <div
            style={{
              display: 'flex',
              color: '#ffffff',
              fontSize: 82,
              fontWeight: 800,
              lineHeight: 1.08,
              marginTop: 18,
              maxWidth: 940,
            }}
          >
            Aprendendo a Lidar com Dinheiro
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ display: 'flex', width: 10, height: 52, borderRadius: 999, background: '#ffffff', opacity: 0.9 }} />
          <div style={{ display: 'flex', color: 'rgba(255,255,255,0.95)', fontSize: 34, marginLeft: 24, maxWidth: 1000 }}>
            Autoavaliação, avaliação entre pares e culminância do projeto
          </div>
        </div>
      </div>
    ),
    size
  )
}
