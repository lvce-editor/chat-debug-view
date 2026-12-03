import type { ChatViewEvent } from '../ChatViewEvent/ChatViewEvent.ts'
import { getEventTime } from '../GetEventTime/GetEventTime.ts'

export interface EventWithTime {
  readonly event: ChatViewEvent
  readonly time: number
}

export const getEventsWithTime = (events: readonly ChatViewEvent[]): readonly EventWithTime[] => {
  const eventsWithTime: EventWithTime[] = []
  for (const event of events) {
    const time = getEventTime(event)
    if (time !== undefined) {
      eventsWithTime.push({ event, time })
    }
  }
  return eventsWithTime
}
