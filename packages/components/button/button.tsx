import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "../utils/cn"

const buttonVariants = cva("inline-flex rounded-md px-4 py-2")

export function Button(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button {...props} className={cn(buttonVariants())} />
}
