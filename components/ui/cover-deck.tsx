"use client"

import * as React from "react"

export type CoverFlowItem = {
  id: string
  title: string
  subtitle?: string
  imageSrc: string
  imageAlt?: string
  [key: string]: unknown
}

export type CoverFlowRenderImageContext = {
  style: React.CSSProperties
  priority: boolean
  active: boolean
  offset: number
}

export type CoverFlowHandle = {
  next: () => void
  prev: () => void
  goTo: (index: number) => void
}

export type CoverDeckProps = Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "children"> & {
  items: CoverFlowItem[]
  index?: number
  initialIndex?: number
  onIndexChange?: (index: number) => void
  loop?: boolean
  showTitle?: boolean
  showHint?: boolean
  reflectionOpacity?: number
  renderImage?: (item: CoverFlowItem, context: CoverFlowRenderImageContext) => React.ReactNode
  autoplay?: boolean
  autoplayDelay?: number
}

/** Layout constants must stay in sync with the --cd-* variables in app/globals.css. */
const GAP_RATIO = 0.56
const VISIBLE_RANGE = 3
const DRAG_START_DISTANCE = 6
const SNAP_THRESHOLD = 0.3
const FLING_VELOCITY = 0.5
const FLING_THRESHOLD = 0.06

const FACE_STYLE: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
}

function clampIndex(value: number, count: number) {
  return Math.min(Math.max(value, 0), Math.max(count - 1, 0))
}

function normalizeOffset(offset: number, count: number, loop: boolean) {
  if (!loop || count < 3) return offset
  const half = count / 2
  let wrapped = offset
  if (wrapped > half) wrapped -= count
  if (wrapped < -half) wrapped += count
  return wrapped
}

function DefaultFace({ item, priority }: { item: CoverFlowItem; priority: boolean }) {
  return (
    <img
      src={item.imageSrc}
      alt={item.imageAlt ?? item.title}
      draggable={false}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
    />
  )
}

const CoverDeck = React.forwardRef<CoverFlowHandle, CoverDeckProps>(function CoverDeck(
  {
    items,
    index,
    initialIndex = 0,
    onIndexChange,
    loop = true,
    showTitle = true,
    showHint = false,
    reflectionOpacity = 0.2,
    renderImage,
    autoplay = false,
    autoplayDelay = 4500,
    className,
    style,
    "aria-label": ariaLabel = "Cover deck",
    ...rest
  },
  ref,
) {
  const count = items.length
  const [uncontrolledIndex, setUncontrolledIndex] = React.useState(() => clampIndex(initialIndex, count))
  const active = clampIndex(index ?? uncontrolledIndex, count)

  const viewportRef = React.useRef<HTMLDivElement>(null)
  const dragRef = React.useRef<{
    pointerId: number
    startX: number
    lastX: number
    lastTime: number
    velocity: number
    units: number
    cardIndex: number | null
  } | null>(null)
  const movedRef = React.useRef(false)

  const [dragUnits, setDragUnits] = React.useState(0)
  const [dragging, setDragging] = React.useState(false)
  const [paused, setPaused] = React.useState(false)

  const setIndex = React.useCallback(
    (next: number) => {
      if (count === 0) return
      const resolved = loop ? ((next % count) + count) % count : clampIndex(next, count)
      if (resolved === active) return
      if (index === undefined) setUncontrolledIndex(resolved)
      onIndexChange?.(resolved)
    },
    [active, count, index, loop, onIndexChange],
  )

  const step = React.useCallback((direction: 1 | -1) => setIndex(active + direction), [active, setIndex])

  React.useImperativeHandle(
    ref,
    () => ({
      next: () => step(1),
      prev: () => step(-1),
      goTo: (target: number) => setIndex(target),
    }),
    [step, setIndex],
  )

  React.useEffect(() => {
    if (!autoplay || paused || dragging || count < 2 || !loop) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => setIndex(active + 1), autoplayDelay)
    return () => window.clearInterval(id)
  }, [autoplay, paused, dragging, count, loop, autoplayDelay, active, setIndex])

  const getSpacing = React.useCallback(() => {
    const viewport = viewportRef.current
    if (!viewport) return 1
    const card = viewport.querySelector<HTMLElement>("[data-cover-card]")
    const width = card?.offsetWidth ?? viewport.clientWidth * 0.5
    return Math.max(width * GAP_RATIO, 1)
  }, [])

  const constrainUnits = React.useCallback(
    (units: number) => {
      if (loop) return units
      return active - clampIndex(active - units, count)
    },
    [active, count, loop],
  )

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (count < 2) return
    if (event.pointerType === "mouse" && event.button !== 0) return
    const target = event.target instanceof Element ? event.target.closest("[data-cover-card]") : null
    const cardIndex = target ? Number(target.getAttribute("data-index")) : Number.NaN
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      velocity: 0,
      units: 0,
      cardIndex: Number.isInteger(cardIndex) ? cardIndex : null,
    }
    movedRef.current = false
    event.currentTarget.setPointerCapture(event.pointerId)
    setDragging(true)
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const elapsed = Math.max(event.timeStamp - drag.lastTime, 1)
    drag.velocity = (event.clientX - drag.lastX) / elapsed
    drag.lastX = event.clientX
    drag.lastTime = event.timeStamp
    const distance = event.clientX - drag.startX
    if (Math.abs(distance) > DRAG_START_DISTANCE) movedRef.current = true
    const units = constrainUnits(distance / getSpacing())
    drag.units = units
    setDragUnits(units)
  }

  const finishDrag = (event: React.PointerEvent<HTMLDivElement>, cancelled: boolean) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    dragRef.current = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    setDragging(false)
    setDragUnits(0)
    if (cancelled) return
    if (!movedRef.current) {
      // Pointer capture retargets the click to the viewport, so a tap on a side cover is handled here.
      if (drag.cardIndex !== null) setIndex(drag.cardIndex)
      return
    }
    const threshold = Math.abs(drag.velocity) > FLING_VELOCITY ? FLING_THRESHOLD : SNAP_THRESHOLD
    if (Math.abs(drag.units) > threshold) step(drag.units > 0 ? -1 : 1)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      step(-1)
    } else if (event.key === "ArrowRight") {
      event.preventDefault()
      step(1)
    } else if (event.key === "Home") {
      event.preventDefault()
      setIndex(0)
    } else if (event.key === "End") {
      event.preventDefault()
      setIndex(count - 1)
    }
  }

  const activeItem = items[active]

  return (
    <div
      className={["cover-deck", className].filter(Boolean).join(" ")}
      style={{ ...style, "--cd-reflection": reflectionOpacity } as React.CSSProperties}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      {...rest}
    >
      <div
        ref={viewportRef}
        className="cover-deck__viewport"
        data-dragging={dragging || undefined}
        tabIndex={0}
        aria-label="Covers. Drag, swipe, or use the arrow keys to browse."
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(event) => finishDrag(event, false)}
        onPointerCancel={(event) => finishDrag(event, true)}
      >
        <div className="cover-deck__stage">
          {items.map((item, position) => {
            const offset = normalizeOffset(position - active, count, loop) + dragUnits
            const abs = Math.abs(offset)
            const isActive = position === active
            const context: CoverFlowRenderImageContext = {
              style: FACE_STYLE,
              priority: isActive,
              active: isActive,
              offset,
            }
            return (
              <div
                key={item.id}
                data-cover-card=""
                data-index={position}
                data-active={isActive || undefined}
                aria-hidden={!isActive || undefined}
                className="cover-deck__card"
                style={
                  {
                    "--offset": offset,
                    "--abs": abs,
                    visibility: abs > VISIBLE_RANGE ? "hidden" : undefined,
                    pointerEvents: abs > 1.9 ? "none" : undefined,
                  } as React.CSSProperties
                }
              >
                <div className="cover-deck__face">
                  {renderImage ? renderImage(item, context) : <DefaultFace item={item} priority={context.priority} />}
                </div>
                {reflectionOpacity > 0 ? (
                  <div className="cover-deck__reflection" aria-hidden="true">
                    {renderImage ? (
                      renderImage(item, { ...context, priority: false, active: false })
                    ) : (
                      <DefaultFace item={item} priority={false} />
                    )}
                  </div>
                ) : null}
              </div>
            )
          })}
        </div>
      </div>

      {showTitle && activeItem ? (
        <div className="cover-deck__caption">
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            {`Cover ${active + 1} of ${count}: ${activeItem.title}`}
          </p>
          <div aria-hidden="true">
            <h3 className="cover-deck__title">{activeItem.title}</h3>
            {activeItem.subtitle ? <p className="cover-deck__subtitle">{activeItem.subtitle}</p> : null}
          </div>
        </div>
      ) : null}

      {showHint ? <p className="cover-deck__hint">Drag, swipe or use ← → to browse</p> : null}
    </div>
  )
})

export { CoverDeck }
export default CoverDeck
