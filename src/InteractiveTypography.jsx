import { useEffect, useRef } from 'react'
import { CustomCursor } from './CustomCursor'
import './interactive-typography.css'

const coordinateKeys = new Set(['x', 'y', 'cursorX', 'cursorY'])

function approach(value, target, rate, tolerance) {
  const gap = target - value
  return Math.abs(gap) < tolerance ? target : value + gap * rate
}

export function InteractiveTypography({ children, interactionRef, text = 'PORTFOLIO' }) {
  const stageRef = useRef(null)
  const wordRef = useRef(null)

  useEffect(() => {
    const stage = stageRef.current
    const word = wordRef.current
    const surface = interactionRef?.current ?? stage?.parentElement
    if (!stage || !word || !surface) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const state = { x: 0, y: 0, cursorX: 0, cursorY: 0, depthX: 0, depthY: 0, reveal: 0, cursor: 0 }
    let pointer = null
    let stageBounds
    let wordBounds
    let boundsDirty = true
    let frame = 0

    function queuePaint() {
      if (!frame) frame = requestAnimationFrame(paint)
    }

    function paint() {
      frame = 0
      if (boundsDirty) {
        stageBounds = stage.getBoundingClientRect()
        wordBounds = word.getBoundingClientRect()
        boundsDirty = false
      }

      const tracked = pointer !== null && !reducedMotion.matches &&
        pointer.x >= stageBounds.left && pointer.x <= stageBounds.right &&
        pointer.y >= stageBounds.top && pointer.y <= stageBounds.bottom &&
        stageBounds.width > 0 && stageBounds.height > 0
      const active = tracked && pointer.x >= wordBounds.left && pointer.x <= wordBounds.right &&
        pointer.y >= wordBounds.top && pointer.y <= wordBounds.bottom
      const showCursor = active && pointer.type === 'mouse'
      const x = active ? pointer.x - stageBounds.left : state.x
      const y = active ? pointer.y - stageBounds.top : state.y
      const wordCenterY = (wordBounds.top + wordBounds.bottom) / 2 - stageBounds.top
      const cursorX = active ? x : state.cursorX
      const cursorY = active ? y + (wordCenterY - y) * .075 : state.cursorY
      const depthX = tracked && pointer.type === 'mouse' ? (pointer.x - stageBounds.left) / stageBounds.width * 2 - 1 : 0
      const depthY = tracked && pointer.type === 'mouse' ? (pointer.y - stageBounds.top) / stageBounds.height * 2 - 1 : 0

      if (active && state.reveal === 0) {
        Object.assign(state, { x, y, cursorX, cursorY })
      }

      const targets = { x, y, cursorX, cursorY, depthX, depthY, reveal: Number(active), cursor: Number(showCursor) }
      let moving = false
      for (const key of Object.keys(targets)) {
        const coordinate = coordinateKeys.has(key)
        const rate = reducedMotion.matches ? 1 : coordinate ? .27 : .18
        state[key] = approach(state[key], targets[key], rate, coordinate ? .28 : .008)
        moving ||= state[key] !== targets[key]
      }

      const style = stage.style
      style.setProperty('--portfolio-mask-x', state.x.toFixed(1) + 'px')
      style.setProperty('--portfolio-mask-y', state.y.toFixed(1) + 'px')
      style.setProperty('--portfolio-mask-alpha', (1 - state.reveal).toFixed(3))
      style.setProperty('--portfolio-cursor-x', state.cursorX.toFixed(1) + 'px')
      style.setProperty('--portfolio-cursor-y', state.cursorY.toFixed(1) + 'px')
      style.setProperty('--portfolio-cursor-alpha', state.cursor.toFixed(3))
      style.setProperty('--portfolio-depth-x', state.depthX.toFixed(3))
      style.setProperty('--portfolio-depth-y', state.depthY.toFixed(3))
      const revealing = state.reveal > 0 ? 'true' : 'false'
      if (stage.dataset.revealing !== revealing) stage.dataset.revealing = revealing

      if (moving) queuePaint()
    }

    function trackPointer(event) {
      if (reducedMotion.matches || !event.isPrimary) return
      pointer = { x: event.clientX, y: event.clientY, type: event.pointerType }
      queuePaint()
    }

    function clearPointer() {
      pointer = null
      queuePaint()
    }

    function endTouch(event) {
      if (event.pointerType !== 'mouse') clearPointer()
    }

    function invalidateBounds() {
      boundsDirty = true
      if (pointer) queuePaint()
    }

    const observer = new ResizeObserver(invalidateBounds)
    observer.observe(stage)
    observer.observe(word)

    surface.addEventListener('pointerenter', trackPointer, { passive: true })
    surface.addEventListener('pointermove', trackPointer, { passive: true })
    surface.addEventListener('pointerdown', trackPointer, { passive: true })
    surface.addEventListener('pointerleave', clearPointer, { passive: true })
    surface.addEventListener('pointerup', endTouch, { passive: true })
    surface.addEventListener('pointercancel', clearPointer, { passive: true })
    window.addEventListener('scroll', invalidateBounds, { passive: true })
    window.addEventListener('blur', clearPointer)
    reducedMotion.addEventListener('change', clearPointer)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      surface.removeEventListener('pointerenter', trackPointer)
      surface.removeEventListener('pointermove', trackPointer)
      surface.removeEventListener('pointerdown', trackPointer)
      surface.removeEventListener('pointerleave', clearPointer)
      surface.removeEventListener('pointerup', endTouch)
      surface.removeEventListener('pointercancel', clearPointer)
      window.removeEventListener('scroll', invalidateBounds)
      window.removeEventListener('blur', clearPointer)
      reducedMotion.removeEventListener('change', clearPointer)
    }
  }, [interactionRef])

  return (
    <div className="portfolio-typography" ref={stageRef}>
      <div className="portfolio-text-layer portfolio-text-fill" aria-hidden="true">
        <span ref={wordRef} dir="ltr">{text}</span>
      </div>
      <div className="portfolio-portrait-layer">{children}</div>
      <div className="portfolio-text-layer portfolio-text-outline" aria-hidden="true">
        <span dir="ltr">{text}</span>
      </div>
      <CustomCursor />
    </div>
  )
}
