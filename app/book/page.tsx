"use client"

import { AppointmentScheduler } from "@/components/ui/appointment-scheduler"
import Link from "next/link"
import Image from "next/image"

// Available dates — next 30 days excluding weekends
function getAvailableDates() {
  const dates: { date: number; hasSlots: boolean }[] = []
  const today = new Date()
  const year = today.getFullYear()
  const month = today.getMonth()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  for (let d = today.getDate() + 1; d <= daysInMonth; d++) {
    const day = new Date(year, month, d).getDay()
    if (day !== 0 && day !== 6) {
      dates.push({ date: d, hasSlots: true })
    }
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

export default function BookPage() {
  const availableDates = getAvailableDates()

  const handleConfirm = (date: number, time: string) => {
    // Redirect to real cal.com booking with prefilled info
    window.open("https://cal.com/ordstudio", "_blank")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-[1280px] mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" aria-label="ORD Studio">
            <Image
              src="/logo.png"
              alt="ORD Studio"
              width={80}
              height={34}
              className="h-[28px] w-auto opacity-80 hover:opacity-100 transition-opacity"
            />
          </Link>
          <Link
            href="/"
            className="font-mono text-[11px] text-muted-foreground/50 hover:text-muted-foreground transition-colors tracking-widest uppercase"
          >
            ← Back to site
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-[1280px] mx-auto px-6 py-16 flex flex-col items-center gap-10">
        <div className="text-center flex flex-col gap-3 max-w-lg">
          <span className="inline-block font-mono text-[10px] text-muted-foreground/50 uppercase tracking-widest border border-border rounded-full px-3 py-1 mx-auto">
            Free Audit Call
          </span>
          <h1 className="font-sans font-bold text-3xl md:text-4xl text-foreground leading-tight">
            Book a free 30-minute call.
          </h1>
          <p className="font-sans text-[15px] text-muted-foreground leading-relaxed">
            Pick a date and time that works for you. No preparation needed — just show up and we'll figure out together what your business actually needs.
          </p>
        </div>

        <AppointmentScheduler
          userName="Andrei Costașco"
          userAvatar="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
          meetingTitle="Free Audit Call"
          meetingType="Video Call (Google Meet)"
          duration="30 Minutes"
          timezone="Europe/Chișinău (EET)"
          availableDates={availableDates}
          timeSlots={timeSlots}
          onConfirm={handleConfirm}
          brandName="cal.com/ordstudio"
        />

        <p className="font-mono text-[11px] text-muted-foreground/30 tracking-wide text-center">
          Clicking confirm will open cal.com to finalize your booking.
        </p>
      </main>
    </div>
  )
}
