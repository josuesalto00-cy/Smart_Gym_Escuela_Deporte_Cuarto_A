import { useRef, useEffect } from "react"

interface SparklineProps {
  data: number[]
  color?: string
  width?: number
  height?: number
}

export default function Sparkline({ data, color = "var(--color-primary)", width = 110, height = 40 }: SparklineProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || data.length < 2) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    canvas.width = width * dpr
    canvas.height = height * dpr
    ctx.scale(dpr, dpr)

    ctx.clearRect(0, 0, width, height)

    const min = Math.min(...data)
    const max = Math.max(...data)
    const range = max - min || 1
    const padding = 2

    const resolvedColor = getComputedStyle(canvas).getPropertyValue(color.replace("var(", "").replace(")", "").trim()) || color

    const points = data.map((v, i) => ({
      x: padding + (i / (data.length - 1)) * (width - padding * 2),
      y: padding + (1 - (v - min) / range) * (height - padding * 2),
    }))

    const gradient = ctx.createLinearGradient(0, 0, 0, height)
    gradient.addColorStop(0, `${resolvedColor || "#EF4444"}33`)
    gradient.addColorStop(1, `${resolvedColor || "#EF4444"}00`)

    ctx.beginPath()
    ctx.moveTo(points[0].x, points[0].y)
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1]
      const curr = points[i]
      const cpx = (prev.x + curr.x) / 2
      ctx.bezierCurveTo(cpx, prev.y, cpx, curr.y, curr.x, curr.y)
    }
    ctx.strokeStyle = resolvedColor || "#EF4444"
    ctx.lineWidth = 1.5
    ctx.stroke()

    ctx.lineTo(points[points.length - 1].x, height)
    ctx.lineTo(points[0].x, height)
    ctx.closePath()
    ctx.fillStyle = gradient
    ctx.fill()
  }, [data, color, width, height])

  return (
    <canvas
      ref={canvasRef}
      style={{ width, height }}
      className="sparkline"
    />
  )
}
