import { CATEGORY_META, EVENTS, formatEventWhen, getEventById } from '../data/events'
import type { EventCategory } from '../types'

interface SavedPanelProps {
  savedIds: string[]
  tastes: EventCategory[]
  onOpenEvent: (id: string) => void
  onUnsave: (id: string) => void
}

export function SavedPanel({ savedIds, tastes, onOpenEvent, onUnsave }: SavedPanelProps) {
  const saved = savedIds
    .map((id) => getEventById(id))
    .filter((e): e is NonNullable<typeof e> => Boolean(e))
    .sort((a, b) => +new Date(a.startsAt) - +new Date(b.startsAt))

  return (
    <section className="panel panel--saved">
      <header className="panel__header">
        <h2>Saved</h2>
        <p>Events you pinned — we will nudge you before they start.</p>
      </header>

      {saved.length === 0 ? (
        <div className="empty">
          <p>Nothing saved yet.</p>
          <p className="empty__hint">
            Explore the map and tap Save on anything that catches your eye.
            {EVENTS.length > 0 && tastes.length > 0
              ? ' Matching tastes are highlighted on the map.'
              : ''}
          </p>
        </div>
      ) : (
        <ul className="event-list">
          {saved.map((event) => {
            const meta = CATEGORY_META[event.category]
            const matched = tastes.includes(event.category)
            return (
              <li key={event.id} className="event-list__item">
                <button type="button" className="event-list__main" onClick={() => onOpenEvent(event.id)}>
                  <span
                    className="event-list__swatch"
                    style={{ background: event.imageGradient }}
                    aria-hidden
                  />
                  <span className="event-list__copy">
                    <span className="event-list__meta">
                      {meta.label}
                      {matched ? ' · For you' : ''}
                    </span>
                    <span className="event-list__title">{event.title}</span>
                    <span className="event-list__when">
                      {formatEventWhen(event.startsAt)} · {event.venue}
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  className="event-list__remove"
                  onClick={() => onUnsave(event.id)}
                  aria-label={`Remove ${event.title}`}
                >
                  Remove
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
