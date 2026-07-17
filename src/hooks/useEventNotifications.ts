import { useEffect, useRef } from 'react'
import { EVENTS } from '../data/events'
import { markNotified, wasNotified } from '../store/persistence'
import type { UserProfile } from '../types'

async function ensurePermission(): Promise<boolean> {
  if (!('Notification' in window)) return false
  if (Notification.permission === 'granted') return true
  if (Notification.permission === 'denied') return false
  const result = await Notification.requestPermission()
  return result === 'granted'
}

export async function requestNotificationPermission(): Promise<boolean> {
  return ensurePermission()
}

function fireNotification(title: string, body: string, tag: string) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return
  try {
    new Notification(title, {
      body,
      tag,
      icon: '/favicon.svg',
    })
  } catch {
    // Some browsers require a service worker for Notification from insecure contexts
  }
}

/**
 * Polls saved events and fires a browser notification when an event
 * is within the user's remind window (or already starting).
 */
export function useEventNotifications(
  savedIds: string[],
  profile: UserProfile,
) {
  const savedRef = useRef(savedIds)
  const profileRef = useRef(profile)
  savedRef.current = savedIds
  profileRef.current = profile

  useEffect(() => {
    if (!profile.notificationsEnabled) return

    const tick = () => {
      const { remindMinutesBefore, notificationsEnabled } = profileRef.current
      if (!notificationsEnabled) return
      if (!('Notification' in window) || Notification.permission !== 'granted') return

      const now = Date.now()
      const windowMs = remindMinutesBefore * 60 * 1000

      for (const id of savedRef.current) {
        if (wasNotified(id)) continue
        const event = EVENTS.find((e) => e.id === id)
        if (!event) continue

        const start = new Date(event.startsAt).getTime()
        const end = new Date(event.endsAt).getTime()
        const msUntil = start - now

        // Notify when within remind window, or if already started but not ended
        if ((msUntil <= windowMs && msUntil > -60_000) || (now >= start && now < end)) {
          const when =
            msUntil <= 0
              ? 'is happening now'
              : msUntil < 60_000
                ? 'starts in under a minute'
                : `starts in about ${Math.max(1, Math.round(msUntil / 60000))} min`

          fireNotification(event.title, `${event.venue} — ${when}`, `scout-${id}`)
          markNotified(id)
        }
      }
    }

    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [profile.notificationsEnabled, profile.remindMinutesBefore])
}
