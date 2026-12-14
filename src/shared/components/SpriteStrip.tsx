import type { ComponentProps, CSSProperties } from "react"
import "../assets/scss/SpriteStrip.scss"

type SpriteStripProps = ComponentProps<"span"> & {
  src: string
  frames: number
  duration: number
}

const SpriteStrip = ({ src, frames, duration, className, style, ...rest }: SpriteStripProps) => (
  <span
    className={className ? `sprite ${className}` : "sprite"}
    style={{ "--frames": frames, "--duration": `${duration}ms`, ...style } as CSSProperties}
    {...rest}
  >
    <img src={src} alt="" className="sprite__strip" draggable={false} />
  </span>
)

export default SpriteStrip
