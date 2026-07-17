import { CATEGORY_META, formatEventWhen } from '../data/events'
import type { CityEvent } from '../types'

interface EventSheetProps {
  event: CityEvent
  saved: boolean
  matched: boolean
  onClose: () => void
  onToggleSave: () => void
}

export function EventSheet({ event, saved, matched, onClose, onToggleSave }: EventSheetProps) {
  const meta = CATEGORY_META[event.category]

  return (
    <aside className="event-sheet" role="dialog" aria-labelledby="event-title">
      <div className="event-sheet__handle" aria-hidden />
      <button type="button" className="event-sheet__close" onClick={onClose} aria-label="Close">
        ×
      </button>

      <div className="event-sheet__hero" style={{ background: event.imageGradient }}>
        <span className="event-sheet__cat">
          <span aria-hidden>{meta.emoji}</span> {meta.label}
        </span>
        {matched && <span className="event-sheet__match">For you</span>}
      </div>

      <div className="event-sheet__body">
        <p className="event-sheet__when">{formatEventWhen(event.startsAt)}</p>
        <h2 id="event-title">{event.title}</h2>
        <p className="event-sheet__venue">
          {event.venue} · {event.address}
        </p>
        <p className="event-sheet__desc">{event.description}</p>
        <p className="event-sheet__price">{event.price}</p>

        <div className="event-sheet__actions">
          <button
            type="button"
            className={`btn btn--primary ${saved ? 'is-saved' : ''}`}
            onClick={onToggleSave}
          >
            {saved ? 'Saved' : 'Save event'}
          </button>
        </div>
      </div>
    </aside>
  )
}
