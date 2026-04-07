"use client";

import { cn } from '@/lib/utils'

interface TrackingEvent {
  time: string
  location: string
  event: string
}

interface TrackingTimelineProps {
  events?: TrackingEvent[]
  className?: string
}

export default function TrackingTimeline({
  events = [],
  className = '',
}: Partial<TrackingTimelineProps>) {
  return (
    <div className={cn('space-y-4', className)}>
      {events.map((item, i) => (
        <div key={item.time + item.location + i} className="flex gap-3">
          <div className="flex flex-col items-center">
            <span className="mt-1 h-3 w-3 rounded-full bg-[#D40511]" />
            {i < events.length - 1 && <span className="h-full w-px bg-[#333333]/20" />}
          </div>
          <div className="pb-4">
            <p className="text-xs text-[#333333]/70">{item.time}</p>
            <p className="text-sm font-medium text-[#333333]">{item.event}</p>
            <p className="text-sm text-[#333333]/80">{item.location}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
