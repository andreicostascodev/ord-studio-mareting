"use client"

import { useState } from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { X } from "lucide-react"
import { AppointmentScheduler } from "@/components/ui/appointment-scheduler"

// Weekday slots for the rest of the current month — computed client-side
function getAvailableDates() {
  const dates: { date: number; hasSlots: boolean }[] = []
  const today = new Date()
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate()
  for (let d = today.getDate() + 1; d <= daysInMonth; d++) {
    const dow = new Date(today.getFullYear(), today.getMonth(), d).getDay()
    if (dow !== 0 && dow !== 6) dates.push({ date: d, hasSlots: true })
  }
  return dates
}

const timeSlots = [
  { time: "09:00", available: true },
  { time: "09:30", available: true },
  { time: "10:00", available: true },
  { time: "10:30", available: true },
  { time: "11:00", available: true },
  { time: "11:30", available: true },
  { time: "12:00", available: true },
  { time: "13:00", available: true },
  { time: "13:30", available: true },
  { time: "14:00", available: true },
  { time: "14:30", available: true },
  { time: "15:00", available: true },
  { time: "15:30", available: true },
  { time: "16:00", available: true },
  { time: "16:30", available: true },
  { time: "17:00", available: true },
]

interface BookingModalProps {
  children: React.ReactNode
}

export function BookingModal({ children }: BookingModalProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Invisible wrapper — captures click from any child button */}
      <span
        style={{ display: "contents" }}
        onClick={() => setOpen(true)}
      >
        {children}
      </span>

      <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
        <DialogPrimitive.Portal>
          {/* Backdrop */}
          <DialogPrimitive.Overlay className="fixed inset-0 z-[200] bg-black/75 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 duration-200" />

          {/* Panel */}
          <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-[201] w-full max-w-[1060px] -translate-x-1/2 -translate-y-1/2 px-4 outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 duration-200">

            {/* Header */}
            <div className="flex items-center justify-between mb-4 px-1">
              <div>
                <p className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest">
                  Free · 30 minutes · No commitment
                </p>
                <h2 className="font-sans font-bold text-lg text-foreground mt-0.5">
                  Book a free audit call
                </h2>
              </div>
              <DialogPrimitive.Close className="h-8 w-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors">
                <X className="h-4 w-4" />
                <span className="sr-only">Close</span>
              </DialogPrimitive.Close>
            </div>

            {/* Scheduler */}
            <AppointmentScheduler
              userName="Andrei Costașco"
              userAvatar="/logo.png"
              meetingTitle="Free Audit Call"
              meetingType="Video Call (Google Meet)"
              duration="30 Minutes"
              timezone="Europe/Chișinău (EET)"
              availableDates={getAvailableDates()}
              timeSlots={timeSlots}
              onConfirm={() => {
                window.open("https://cal.com/ordstudio", "_blank")
                setOpen(false)
              }}
              brandName="cal.com/ordstudio"
            />

            <p className="font-mono text-[10px] text-muted-foreground/30 tracking-wide text-center mt-3">
              Clicking confirm will open cal.com to finalize your booking
            </p>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </>
  )
}
