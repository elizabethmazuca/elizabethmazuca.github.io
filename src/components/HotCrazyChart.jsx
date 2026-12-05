import { useState } from 'react'
import '@fontsource/space-grotesk/500.css'
import '@fontsource/space-grotesk/700.css'
import './HotCrazyChart.css'

// Plot area inside the SVG's 560×540 viewBox
const X0 = 70
const X1 = 530
const Y0 = 470 // bottom (0)
const Y1 = 20 // top (10)
const X_MAX = 250 // °F
const Y_MAX = 10

const x = (temp) => X0 + (temp / X_MAX) * (X1 - X0)
const y = (crazy) => Y0 - (crazy / Y_MAX) * (Y0 - Y1)

// [label, °F, crazy, where the label sits, in the danger zone, full name, what it does]
const POINTS = [
  ['YOLOv9', 150, 9, 'right', true, 'YOLOv9', 'AI model that identifies obstacles in camera footage.'],
  ['Autonomous Mode', 175, 8, 'left', true, 'Autonomous Mode', 'Combines sensor data and navigation for autonomous driving.'],
  ['ZED2i Camera', 100, 7, 'right', false, 'ZED2i stereo camera', 'Measures depth and distance to understand surroundings.'],
  ['A* Path', 50, 6, 'below', false, 'A* path generation', 'Calculates a navigational path through mapped terrain.'],
  ['Arm Wrist Camera', 100, 6, 'below', false, 'Arm wrist ZED camera', 'Provides a closer view for robotic manipulation and autonomous typing.'],
  ['Front Panoramic Camera', 75, 4, 'top', false, 'Front panoramic camera', 'Captures a wide view of terrain for geological observation.'],
  ['Tire Tread', 0, 0, 'above', false, 'Redesigned tire tread', 'Improves traction and absorbs vibrations.'],
  ['Two-Claw Gripper', 125, 1, 'right', false, 'Two-claw gripper', 'Grabs and manipulates objects.'],
  ['Cooling Fans', 50, 1, 'above', false, 'Cooling fans', 'Increase airflow to reduce overheating risks.'],
]

const LABEL = {
  right: { dx: 11, dy: 4, anchor: 'start' },
  left: { dx: -11, dy: 4, anchor: 'end' },
  below: { dx: 0, dy: 22, anchor: 'middle' },
  above: { dx: 10, dy: -12, anchor: 'start' },
  top: { dx: 0, dy: -14, anchor: 'middle' },
}

const X_TICKS = Array.from({ length: 11 }, (_, i) => i * 25)
const Y_TICKS = Array.from({ length: 11 }, (_, i) => i)

// Titan Rover parts and features plotted by how hot they run vs how much
// processing they need, in the spirit of the Hot/Crazy Scale
export default function HotCrazyChart() {
  const [tip, setTip] = useState(null)

  return (
    <figure
      className="hot-crazy"
      // On touch, a tapped tooltip stays until you tap somewhere other than a point
      onPointerDown={(e) => !e.target.closest('.hot-crazy__point') && setTip(null)}
    >
      <h3 className="hot-crazy__title">
        Titan Rover <span className="hot-crazy__slash">//</span>{' '}
        <a href="https://how-i-met-your-mother.fandom.com/wiki/Hot/Crazy_Scale" target="_blank" rel="noopener noreferrer">
          Hot Vs Crazy Scale
        </a>
      </h3>

      <svg
        className="hot-crazy__chart"
        viewBox="0 0 560 540"
        role="img"
        aria-label="Scatter plot of rover parts by operating temperature (hot) and processing load (crazy). YOLOv9 and Autonomous Mode sit in the danger zone: hot and crazy."
      >
        {/* Grid */}
        {X_TICKS.map((t) => (
          <line key={`gx${t}`} className="hot-crazy__grid" x1={x(t)} x2={x(t)} y1={Y1} y2={Y0} />
        ))}
        {Y_TICKS.map((t) => (
          <line key={`gy${t}`} className="hot-crazy__grid" x1={X0} x2={X1} y1={y(t)} y2={y(t)} />
        ))}
        {/* Danger zone (over the grid): 125°F and up, above the line */}
        <polygon className="hot-crazy__danger" points={`${x(125)},${y(5)} ${x(125)},${y(10)} ${x(250)},${y(10)}`} />
        <line className="hot-crazy__axis" x1={X0} x2={X1} y1={Y0} y2={Y0} />
        <line className="hot-crazy__axis" x1={X0} x2={X0} y1={Y1} y2={Y0} />

        {/* Tick labels */}
        {X_TICKS.map((t) => (
          <text key={`tx${t}`} className="hot-crazy__tick" x={x(t)} y={Y0 + 18} textAnchor="middle">
            {t}°F
          </text>
        ))}
        {Y_TICKS.map((t) => (
          <text key={`ty${t}`} className="hot-crazy__tick" x={X0 - 10} y={y(t) + 4} textAnchor="end">
            {t}
          </text>
        ))}

        {/* The line: hot and crazy in equal measure */}
        <line className="hot-crazy__line" x1={x(0)} y1={y(0)} x2={x(250)} y2={y(10)} />

        {/* Drawn after the grid and line so nothing crosses it */}
        <text className="hot-crazy__danger-label" x={(x(125) + x(250)) / 2} y={y(10) + 20} textAnchor="middle">
          DANGER ZONE
        </text>


        {POINTS.map(([label, temp, crazy, side, danger, name, desc]) => {
          const l = LABEL[side]
          // Hover (or keyboard focus) shows the description; it follows the cursor like the Play page
          const show = (e) => {
            const r = e.currentTarget.getBoundingClientRect()
            setTip({ name, desc, danger, x: e.clientX ?? r.left + r.width / 2, y: e.clientY ?? r.top + r.height / 2 })
          }
          return (
            <g
              key={label}
              className={`hot-crazy__point${tip?.name === name ? ' hot-crazy__point--active' : ''}`}
              tabIndex={0}
              role="button"
              aria-label={`${name}: ${desc}`}
              onPointerEnter={show}
              onPointerMove={show}
              onPointerLeave={(e) => e.pointerType !== 'touch' && setTip(null)}
              onFocus={(e) => {
                const r = e.currentTarget.getBoundingClientRect()
                setTip({ name, desc, danger, x: r.left + r.width / 2, y: r.top + r.height / 2 })
              }}
              onBlur={() => setTip(null)}
            >
              {/* Bigger invisible target so the small dots are easy to hit */}
              <circle className="hot-crazy__hit" cx={x(temp)} cy={y(crazy)} r="16" />
              <circle className={`hot-crazy__dot${danger ? ' hot-crazy__dot--danger' : ''}`} cx={x(temp)} cy={y(crazy)} r="6" />
              <text className="hot-crazy__label" x={x(temp) + l.dx} y={y(crazy) + l.dy} textAnchor={l.anchor}>
                {label}
              </text>
            </g>
          )
        })}

        {/* Axis titles */}
        <text className="hot-crazy__axis-title" x={X0 + (X1 - X0) / 2} y={Y0 + 50} textAnchor="middle">
          <tspan className="hot-crazy__axis-name">HOT</tspan> → Operating Temperature
        </text>
        <text
          className="hot-crazy__axis-title"
          transform={`translate(22 ${Y1 + (Y0 - Y1) / 2}) rotate(-90)`}
          textAnchor="middle"
        >
          <tspan className="hot-crazy__axis-name">CRAZY</tspan> ↑ The Processing Load
        </text>
      </svg>

      {tip && (
        <span
          className={`hot-crazy__tip${tip.danger ? ' hot-crazy__tip--danger' : ''}${
            tip.x > window.innerWidth / 2 ? ' hot-crazy__tip--left' : ''
          }`}
          style={{ left: tip.x, top: tip.y }}
          aria-hidden="true"
        >
          <span className="hot-crazy__tip-name">{tip.name}</span>
          <span className="hot-crazy__tip-desc">{tip.desc}</span>
        </span>
      )}
    </figure>
  )
}
