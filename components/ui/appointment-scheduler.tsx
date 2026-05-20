"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Clock, Globe, Video } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

interface TimeSlot {
  time: string
  available: boolean
}

interface AvailableDate {
  date: number
  hasSlots: boolean
}

export interface AppointmentSchedulerProps {
  userName: string
  userAvatar?: string
  meetingTitle: string
  meetingType: string
  duration: string
  timezone: string
  availableDates: AvailableDate[]
  timeSlots: TimeSlot[]
  onDateSelect?: (date: number) => void
  onTimeSelect?: (time: string) => void
  onConfirm?: (date: number, time: string) => void
  brandName?: string
}

export function AppointmentScheduler({
  userName,
  userAvatar,
  meetingTitle,
  meetingType,
  duration,
  timezone,
  availableDates,
  timeSlots,
  onDateSelect,
  onTimeSelect,
  onConfirm,
  brandName = "cal.com/ordstudio",
}: AppointmentSchedulerProps) {
  const now = new Date()
  const [currentMonth, setCurrentMonth] = useState(now.getMonth())
  const [currentYear, setCurrentYear] = useState(now.getFullYear())
  const [selectedDate, setSelectedDate] = useState<number | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [timeFormat, setTimeFormat] = useState<"12h" | "24h">("24h")

  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December",
  ]
  const dayNames = ["SUN","MON","TUE","WED","THU","FRI","SAT"]

  const getDaysInMonth = (month: number, year: number) =>
    new Date(year, month + 1, 0).getDate()

  const getFirstDayOfMonth = (month: number, year: number) =>
    new Date(year, month, 1).getDay()

  const handlePrevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(currentYear - 1) }
    else setCurrentMonth(currentMonth - 1)
  }

  const handleNextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(currentYear + 1) }
    else setCurrentMonth(currentMonth + 1)
  }

  const handleDateClick = (date: number) => {
    const isAvailable = availableDates.find((d) => d.date === date && d.hasSlots)
    if (isAvailable) {
      setSelectedDate(date)
      setSelectedTime(null)
      onDateSelect?.(date)
    }
  }

  const handleTimeClick = (time: string) => {
    setSelectedTime(time)
    onTimeSelect?.(time)
  }

  const daysInMonth = getDaysInMonth(currentMonth, currentYear)
  const firstDay = getFirstDayOfMonth(currentMonth, currentYear)
  const calendarDays: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  const getSelectedDayName = () => {
    if (!selectedDate) return "Select a date"
    return new Date(currentYear, currentMonth, selectedDate).toLocaleDateString("en-US", { weekday: "short" })
  }

  const getSelectedDateFormatted = () => {
    if (!selectedDate) return ""
    return new Date(currentYear, currentMonth, selectedDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })
  }

  const formatTime = (time: string) => {
    if (timeFormat === "24h") return time
    const [hours, minutes] = time.split(":")
    const hour = parseInt(hours)
    const ampm = hour >= 12 ? "PM" : "AM"
    const hour12 = hour % 12 || 12
    return `${hour12}:${minutes} ${ampm}`
  }

  return (
    <div className="flex flex-col lg:flex-row w-full max-w-5xl rounded-2xl border border-border bg-card overflow-hidden shadow-2xl shadow-black/40">

      {/* Left — Meeting info */}
      <div className="w-full lg:w-72 border-b lg:border-b-0 lg:border-r border-border p-6 flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9 ring-1 ring-border">
            <AvatarImage src={userAvatar} alt={userName} />
            <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
          </Avatar>
          <span className="font-sans text-[13px] text-muted-foreground">{userName}</span>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="font-sans font-bold text-xl text-foreground leading-snug">{meetingTitle}</h2>

          <div className="flex flex-col gap-2.5 text-[13px] text-muted-foreground">
            <div className="flex items-center gap-2">
              <Video className="h-3.5 w-3.5 shrink-0" />
              <span>{meetingType}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 shrink-0" />
              <span>{duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="h-3.5 w-3.5 shrink-0" />
              <span>{timezone}</span>
            </div>
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-border">
          <p className="font-mono text-[10px] text-muted-foreground/30 tracking-widest uppercase">
            {brandName}
          </p>
        </div>
      </div>

      {/* Center — Calendar */}
      <div className="flex-1 p-5 md:p-6 border-b lg:border-b-0 lg:border-r border-border">
        {/* Month nav */}
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-sans font-semibold text-[15px] text-foreground">
            {monthNames[currentMonth]}{" "}
            <span className="text-muted-foreground font-normal">{currentYear}</span>
          </h3>
          <div className="flex gap-1">
            <button
              onClick={handlePrevMonth}
              className="h-8 w-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={handleNextMonth}
              className="h-8 w-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 mb-1">
          {dayNames.map((day) => (
            <div key={day} className="text-center font-mono text-[10px] text-muted-foreground/40 tracking-widest py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((day, index) => {
            if (day === null) return <div key={`e-${index}`} />

            const isAvailable = availableDates.find((d) => d.date === day && d.hasSlots)
            const isSelected = day === selectedDate
            const today = new Date()
            const isPast =
              new Date(currentYear, currentMonth, day) <
              new Date(today.getFullYear(), today.getMonth(), today.getDate())

            return (
              <button
                key={day}
                onClick={() => handleDateClick(day)}
                disabled={!isAvailable || isPast}
                className={cn(
                  "relative h-10 rounded-lg font-sans text-[13px] font-medium transition-all duration-150",
                  isSelected && "bg-accent text-black shadow-lg shadow-accent/20",
                  !isSelected && isAvailable && !isPast &&
                    "text-foreground hover:bg-secondary",
                  (!isAvailable || isPast) &&
                    "text-muted-foreground/25 cursor-not-allowed",
                )}
              >
                {day}
                {isAvailable && !isSelected && !isPast && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-accent/60" />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Right — Time slots */}
      <div className="w-full lg:w-64 p-5 flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="font-sans text-[13px]">
            {selectedDate ? (
              <>
                <span className="font-semibold text-foreground">{getSelectedDayName()}</span>
                <span className="text-muted-foreground">, {getSelectedDateFormatted()}</span>
              </>
            ) : (
              <span className="text-muted-foreground">Pick a date</span>
            )}
          </div>
          <div className="flex gap-0.5 rounded-lg bg-secondary p-1">
            {(["12h","24h"] as const).map((fmt) => (
              <button
                key={fmt}
                onClick={() => setTimeFormat(fmt)}
                className={cn(
                  "px-2 py-0.5 font-mono text-[10px] rounded-md transition-colors",
                  timeFormat === fmt
                    ? "bg-background text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {fmt}
              </button>
            ))}
          </div>
        </div>

        {/* Slots */}
        <div className="flex flex-col gap-1.5 overflow-y-auto flex-1 max-h-[380px] pr-1">
          {!selectedDate ? (
            <p className="font-sans text-[13px] text-muted-foreground/40 text-center mt-8">
              Select a date to see available times.
            </p>
          ) : (
            timeSlots.map((slot) => {
              const isSelected = slot.time === selectedTime
              return (
                <button
                  key={slot.time}
                  onClick={() => handleTimeClick(slot.time)}
                  disabled={!slot.available}
                  className={cn(
                    "w-full py-2.5 px-4 rounded-lg font-sans text-[13px] font-medium transition-all duration-150",
                    isSelected && "bg-accent text-black shadow-md shadow-accent/20",
                    !isSelected && slot.available && "bg-secondary/60 text-foreground hover:bg-secondary",
                    !slot.available && "text-muted-foreground/30 cursor-not-allowed",
                  )}
                >
                  {formatTime(slot.time)}
                </button>
              )
            })
          )}
        </div>

        {/* Confirm */}
        {selectedDate && selectedTime && (
          <button
            onClick={() => onConfirm?.(selectedDate, selectedTime)}
            className="w-full py-3 rounded-lg font-sans font-semibold text-[13px] bg-accent text-black transition-all hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-accent/20"
          >
            Confirm — {getSelectedDateFormatted()} at {formatTime(selectedTime)}
          </button>
        )}
      </div>
    </div>
  )
}
