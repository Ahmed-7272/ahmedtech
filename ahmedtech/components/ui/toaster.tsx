"use client"

import {
  ToastProvider,
  ToastViewport,
  ToastWithIcon,
  ToastTitle,
  ToastDescription,
  ToastClose,
} from "@/components/ui/toast"
import { useToast } from "@/hooks/use-toast"

export function Toaster() {
  const { toasts } = useToast()

  return (
    <ToastProvider>
      {toasts.map(({ id, title, description, action, variant, icon, ...props }) => (
        <ToastWithIcon key={id} variant={variant} icon={icon} {...props}>
          <div className="grid gap-1">
            {title && <ToastTitle>{title}</ToastTitle>}
            {description && <ToastDescription>{description}</ToastDescription>}
          </div>
          {action}
          <ToastClose />
        </ToastWithIcon>
      ))}
      <ToastViewport />
    </ToastProvider>
  )
}
