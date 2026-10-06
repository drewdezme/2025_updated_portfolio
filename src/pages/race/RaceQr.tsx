import React, { useRef, useState, useEffect } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Link } from 'react-router-dom'
import ModeratorGate from '../../components/race/ModeratorGate'
import RacePageShell from '../../components/race/RacePageShell'
import { fetchRaceConfig, raceRegisterUrl, type RaceConfig } from '../../lib/raceApi'
import { PAY_AT_SHOP_NOTICE } from '../../lib/racePricing'

const RaceQr: React.FC = () => {
  return (
    <ModeratorGate title="Registration QR">
      <QrPoster />
    </ModeratorGate>
  )
}

const QrPoster: React.FC = () => {
  const svgRef = useRef<HTMLDivElement>(null)
  const [config, setConfig] = useState<RaceConfig | null>(null)
  const url = raceRegisterUrl()

  useEffect(() => {
    fetchRaceConfig().then(setConfig).catch(() => setConfig(null))
  }, [])

  const downloadPng = () => {
    const svg = svgRef.current?.querySelector('svg')
    if (!svg) return
    const serializer = new XMLSerializer()
    const source = serializer.serializeToString(svg)
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' })
    const svgUrl = URL.createObjectURL(blob)
    const img = new Image()
    img.onload = () => {
      const size = 512
      const canvas = document.createElement('canvas')
      canvas.width = size
      canvas.height = size
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, size, size)
      ctx.drawImage(img, 0, 0, size, size)
      URL.revokeObjectURL(svgUrl)
      canvas.toBlob((png) => {
        if (!png) return
        const link = document.createElement('a')
        link.href = URL.createObjectURL(png)
        link.download = 'race-registration-qr.png'
        link.click()
        URL.revokeObjectURL(link.href)
      })
    }
    img.src = svgUrl
  }

  return (
    <RacePageShell title="Scan to register">
      <div className="max-w-lg mx-auto text-center space-y-6">
        <p className="text-xl font-semibold text-white">{config?.eventName ?? 'IAM-RC Club Race'}</p>
        <p className="text-gray-400 text-sm">Scan with your phone camera to open the registration form.</p>

        <div
          ref={svgRef}
          className="inline-block bg-white p-6 rounded-xl shadow-lg"
        >
          <QRCodeSVG value={url} size={280} level="M" includeMargin />
        </div>

        <p className="text-xs text-gray-500 break-all">{url}</p>
        <p className="text-sm text-amber-200/90">{PAY_AT_SHOP_NOTICE}</p>

        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" className="btn-primary" onClick={downloadPng}>
            Download PNG
          </button>
          <Link to="/race/admin" className="btn-secondary">
            Back to organizer
          </Link>
        </div>

        <p className="text-gray-500 text-xs print:hidden">
          Tip: use your browser Print dialog on this page for a table tent.
        </p>
      </div>
    </RacePageShell>
  )
}

export default RaceQr
