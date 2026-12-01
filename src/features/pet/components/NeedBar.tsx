import type { CSSProperties } from "react"
import "../assets/scss/NeedBar.scss"

type NeedBarColor = "pink" | "mint" | "lilac"

type NeedBarProps = {
    label: string
    value: number
    x: number
    y: number 
    color: NeedBarColor
}

const NeedBar = ({ label, value, x , y, color }: NeedBarProps) => (
    <div
    className={`need-bar need-bar--${color}`}
    style={{ "--x": x, "--y": y, "--value": value } as CSSProperties }
    role="meter"
    aria-label={label}
    aria-valuenow={Math.round(value)}
    aria-valuemin={0}
    aria-valuemax={100}
    >
        <span className="need-bar__fill"/>
    </div>
)

export default NeedBar