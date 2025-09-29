"use client"

import Image from "next/image"
import clsx from "clsx"

type LogoProps = {
  src?: string
  alt?: string
  size?: number
  shape?: "circle" | "squircle" | "rounded"
  ring?: boolean
  shadow?: boolean
  objectPosition?: string
}

export function Logo({
  src = "/bb_logo.png",
  alt = "Barrister Booster",
  size = 64,
  shape = "circle",
  ring = true,
  shadow = true,
  objectPosition = "53% 50%",
}: LogoProps) {
  const wrapper = clsx(
    "overflow-hidden inline-flex items-center justify-center bg-[oklch(0.18_0.1_255)]",
    shape === "circle" && "rounded-full",
    shape === "squircle" && "rounded-[28%]",
    shape === "rounded" && "rounded-xl",
    ring && "ring-1 ring-[oklch(0.7_0.02_220)]/40",
    shadow && "shadow-sm"
  )

  return (
    <div className={wrapper} style={{ width: size, height: size }}>
      <Image
        src={src}
        alt={alt}
        width={size}
        height={size}
        className="h-full w-full object-cover"
        style={{ objectPosition }}
        priority
      />
    </div>
  )
}

export default Logo
