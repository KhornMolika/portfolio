"use client"

import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "!rounded-none !border-2 !border-ink !bg-card !text-ink !shadow-[5px_5px_0_var(--ink)]",
          title: "!text-ink !font-semibold",
          description: "!text-muted",
          actionButton: "!rounded-none !bg-ink !text-paper",
          cancelButton: "!rounded-none !border-2 !border-ink !bg-card !text-ink",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
