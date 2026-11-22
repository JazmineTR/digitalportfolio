// src/components/ui/pogostick.tsx
import { useEffect, useState } from "react"
import { motion, useReducedMotion, type Transition } from "framer-motion"

interface PogoStickProps {
  src?: string
  hop?: number       // seconds per hop
  hops?: number      // hops to cross the screen

  // Sizes scale with the window. Each is a fraction of the window,
  // clamped between a min and max in px so it never gets silly.
  sizeVw?: number    // image width as % of window width   (e.g. 6 = 6vw)
  minSize?: number   // smallest image width in px
  maxSize?: number   // largest image width in px

  heightVh?: number  // jump height as % of window height  (e.g. 20 = 20vh)
  minHeight?: number // smallest jump in px
  maxHeight?: number // largest jump in px

  bottomVh?: number  // distance from bottom of screen as % of window height
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

// Tracks the window size and updates on resize / phone rotation.
function useWindowSize() {
  const get = () => ({ w: window.innerWidth, h: window.innerHeight })
  const [size, setSize] = useState(get)
  useEffect(() => {
    const onResize = () => setSize(get())
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])
  return size
}

export default function PogoStick({
  src = "/pogo.png",
  hop = 0.7,
  hops = 7,
  sizeVw = 6,
  minSize = 40,
  maxSize = 120,
  heightVh = 20,
  minHeight = 60,
  maxHeight = 260,
  bottomVh = 4,
}: PogoStickProps) {
  const reduce = useReducedMotion()
  const { w, h } = useWindowSize()
  if (reduce) return null

  const size = clamp((w * sizeVw) / 100, minSize, maxSize)
  const height = clamp((h * heightVh) / 100, minHeight, maxHeight)
  const bottom = (h * bottomVh) / 100

  const travel: Transition = {
    duration: hop * hops,
    ease: "linear",
    repeat: Infinity,
  }

  const bounce: Transition = {
    y: {
      duration: hop,
      repeat: Infinity,
      times: [0, 0.5, 1],
      ease: ["easeOut", "easeIn"],
    },
    scaleY: {
      duration: hop,
      repeat: Infinity,
      times: [0, 0.15, 0.85, 1],
    },
    rotate: { duration: hop, repeat: Infinity, ease: "easeInOut" },
  }

  return (
    <div
      aria-hidden
      style={{
        position: "fixed",
        inset: 0,              // covers the whole screen
        zIndex: -1,            // sits behind page content
        pointerEvents: "none", // clicks go through
        overflow: "hidden",
      }}
    >
      <motion.div
        // key restarts the trip when the window width changes,
        // so the start/end points stay just off-screen
        key={w}
        style={{ position: "absolute", bottom, left: 0 }}
        initial={{ x: -size }}
        animate={{ x: w }}
        transition={travel}
      >
        <motion.img
          src={src}
          alt=""
          style={{ display: "block", width: size, height: "auto", transformOrigin: "bottom center" }}
          animate={{
            y: [0, -height, 0],
            scaleY: [1, 0.85, 0.85, 1],
            rotate: [-6, 6, -6],
          }}
          transition={bounce}
        />
      </motion.div>
    </div>
  )
}
