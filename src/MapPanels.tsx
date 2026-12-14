import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowUpRight, ChevronRight, Crosshair, MapPin, Route, ScanLine, Waves, X } from 'lucide-react'
import { districts, type District } from './districts'
import type { Adapter } from './city/controller'
import type { Effects } from './city/renderer'
import { DistrictIcon } from './Symbols'

export type Options = Effects & { markers: boolean }
export const accent = (color: string) => ({ '--accent': color }) as CSSProperties

export function Close({ onClick }: { onClick: () => void }) {
  return (
    <button aria-label="閉じる" className="close" onClick={onClick}>
      <X size={20} />
    </button>
  )
}

export function Panel({
  title,
  caption,
  children,
  close,
  secondary = false,
}: {
  title: string
  caption: string
  children: ReactNode
  close: () => void
  secondary?: boolean
}) {
  return (
    <motion.aside
      aria-label={title}
      className={`sheet ${secondary ? 'secondary' : ''}`}
      initial={{ opacity: 0, y: 9, scale: 0.975 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.984 }}
      transition={{ duration: 0.18, ease: [0.18, 0.75, 0.34, 1] }}
    >
      <div className="sheet-content">
        <div className="sheet-header">
          <div>
            <div className="eyebrow">{caption}</div>
            <h2>{title}</h2>
          </div>
          <Close onClick={close} />
        </div>
        {children}
      </div>
    </motion.aside>
  )
}

export function AreaList({ select }: { select: (index: number) => void }) {
  return (
    <nav className="area-list" aria-label="エリアを選択">
      {districts.map((d, i) => (
        <button key={d.key} onClick={() => select(i)} style={accent(d.color)}>
          <span className="district-icon">
            <DistrictIcon id={d.key} />
          </span>
          <span className="flex flex-col items-start gap-[2px]">
            <span>{d.name}</span>
            <span className="roman">{d.english}</span>
          </span>
          <ChevronRight className="ml-auto" size={16} />
        </button>
      ))}
    </nav>
  )
}

export function AreaInfo({
  area,
  region,
  spot,
  go,
  back,
  close,
}: {
  area: District
  region: number
  spot: number
  go: (place: number) => void
  back: () => void
  close: () => void
}) {
  return (
    <motion.aside
      aria-label={`${area.name}の情報`}
      className="sheet info-sheet"
      style={accent(area.color)}
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -12 }}
      transition={{ duration: 0.2 }}
    >
      <div className="sheet-content">
        <div className="flex justify-between items-center info-nav">
          <button className="back-link" onClick={back}>
            <ArrowLeft size={15} />
            全域に戻る
          </button>
          <Close onClick={close} />
        </div>
        <button className="area-heading flex gap-3 items-center" title="エリア全体を見る" onClick={() => go(-1)}>
          <span className="district-icon">
            <DistrictIcon id={area.key} />
          </span>
          <span>
            <span className="eyebrow">{`0${region + 1} // ${area.english}`}</span>
            <span className="area-name">{area.name}</span>
          </span>
        </button>
        <p className="area-blurb">{area.description}</p>
        <h3 className="spot-label">主要スポット</h3>
        {area.stops.map((stop, index) => (
          <button key={stop.name} className="spot" aria-pressed={spot === index} onClick={() => go(index)}>
            <Crosshair size={16} />
            {stop.name}
            <ArrowUpRight className="ml-auto" size={15} />
          </button>
        ))}
      </div>
    </motion.aside>
  )
}

const switches = [
  ['markers', 'エリアマーカー', MapPin],
  ['roads', '高速道路を強調', Route],
  ['grid', 'ホログラム表示', ScanLine],
  ['traffic', '街のアニメーション', Waves],
] as const

export function Layers({
  options,
  toggle,
  mode,
}: {
  options: Options
  toggle: (item: keyof Options) => void
  mode?: Adapter
}) {
  return (
    <div className="layers">
      {switches.map(
        ([key, title, Icon]) =>
          (mode !== 'image' || key === 'markers' || key === 'grid') && (
            <button key={key} role="switch" aria-checked={options[key]} onClick={() => toggle(key)}>
              <Icon size={17} />
              {title}
              <span aria-hidden className="toggle ml-auto" />
            </button>
          ),
      )}
    </div>
  )
}

const controls = [
  ['回転・傾き', '左ドラッグ'],
  ['平行移動', '右ドラッグ / 矢印キー'],
  ['ズーム', 'ホイール / + / -'],
  ['左右に回転', 'Q / E'],
  ['視点をリセット', 'R'],
  ['マーカー表示', 'M'],
]
const gestures = [
  ['回転・傾き', '1本指でドラッグ'],
  ['平行移動', '2本指でドラッグ'],
  ['ズーム', 'ピンチイン・アウト'],
]

export function Help({ close, mode }: { close: () => void; mode?: Adapter }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const touch = matchMedia('(pointer:coarse)').matches
  useEffect(() => {
    const modal = dialog.current!
    modal.showModal()
    return () => modal.close()
  }, [])
  return (
    <dialog
      ref={dialog}
      aria-label="操作ガイド"
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="guide">
        <div className="sheet-header">
          <div>
            <div className="eyebrow">Controls</div>
            <h2>操作ガイド</h2>
          </div>
          <Close onClick={close} />
        </div>
        <dl>
          {(touch ? gestures : controls).map(([action, key]) => (
            <div key={action}>
              <dt>{action}</dt>
              <dd>{key}</dd>
            </div>
          ))}
        </dl>
        <p>
          マーカーを{touch ? 'タップ' : 'クリック'}
          すると、そのエリアの見どころに移動できます。2D表示ではドラッグで地図を移動します。
        </p>
        {mode === 'image' && (
          <p>この端末では簡易マップを表示しています。立体表示にはWebGL 2を有効にしてください。</p>
        )}
      </div>
    </dialog>
  )
}
