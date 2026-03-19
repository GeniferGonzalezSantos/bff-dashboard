"use client"

import type { ReactNode } from "react"
import Image from "next/image"

interface AccordionProps {
  title: string
  subtitle?: string
  value?: string
  children: ReactNode
  defaultOpen?: boolean
}

export function Accordion({
  title,
  subtitle,
  value,
  children,
  defaultOpen = false,
}: AccordionProps) {
  return (
    <details
      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
      open={defaultOpen}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 marker:content-none">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-900">{title}</p>
          {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
        </div>

        <div className="flex items-center gap-4">
          {value ? <span className="text-sm font-medium text-slate-700">{value}</span> : null}
         <span className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 transition-transform duration-200 group-open:rotate-180">
            <Image
              src="/arrow-down.svg"
              alt="Expandir"
              width={16}
              height={16}
              className="opacity-70"
            />
        </span>
        </div>
      </summary>

      <div className="border-t border-slate-100 px-5 py-4">{children}</div>
    </details>
  )
}
