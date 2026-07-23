import { useRef, useEffect } from "react"
import { Heart } from "lucide-react"
import styles from "./dashboard.module.css"

interface HeartPulseProps {
  bpm?: number
}

export default function HeartPulse({ bpm = 68 }: HeartPulseProps) {
  const ecgRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ecgRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    canvas.width = w * dpr
    canvas.height = h * dpr
    ctx.scale(dpr, dpr)

    let frame = 0
    let animId: number

    const drawEcg = () => {
      ctx.clearRect(0, 0, w, h)

      const resolvedPrimary = getComputedStyle(document.documentElement).getPropertyValue("--color-primary").trim() || "#EF4444"
      ctx.strokeStyle = resolvedPrimary
      ctx.lineWidth = 1.5
      ctx.lineJoin = "round"
      ctx.lineCap = "round"

      ctx.beginPath()

      const cycleWidth = 120
      const mid = h / 2

      for (let x = 0; x < w; x++) {
        const pos = (x + frame) % cycleWidth
        let y = mid

        if (pos < 20) {
          y = mid
        } else if (pos < 25) {
          y = mid - 4
        } else if (pos < 30) {
          y = mid + 3
        } else if (pos < 35) {
          y = mid - 22
        } else if (pos < 40) {
          y = mid + 8
        } else if (pos < 50) {
          y = mid
        } else if (pos < 60) {
          y = mid - 8
        } else if (pos < 75) {
          y = mid + 2
        } else {
          y = mid
        }

        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }

      ctx.stroke()
      frame += 1.5
      animId = requestAnimationFrame(drawEcg)
    }

    drawEcg()
    return () => cancelAnimationFrame(animId)
  }, [])

  return (
    <div className={styles.heartPulse}>
      <div className={styles.heartIcon}>
        <Heart size={28} color="var(--color-primary)" fill="var(--color-primary)" />
        <div className={styles.pulseRing} />
        <div className={`${styles.pulseRing} ${styles.pulseRing2}`} />
      </div>
      <div>
        <span className={styles.heartBpm}>{bpm}</span>
        <span className={styles.heartBpmLabel}> bpm</span>
      </div>
      <div className={styles.heartEcg}>
        <canvas ref={ecgRef} style={{ width: "100%", height: "100%" }} />
      </div>
    </div>
  )
}
