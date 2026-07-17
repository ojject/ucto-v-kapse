import type { AppView } from '../types'

interface BottomNavProps {
  view: AppView
  savedCount: number
  onChange: (view: AppView) => void
}

export function BottomNav({ view, savedCount, onChange }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="Primary">
      <button
        type="button"
        className={view === 'map' ? 'is-active' : ''}
        onClick={() => onChange('map')}
      >
        <span className="bottom-nav__icon" aria-hidden>
          ⌖
        </span>
        Map
      </button>
      <button
        type="button"
        className={view === 'saved' ? 'is-active' : ''}
        onClick={() => onChange('saved')}
      >
        <span className="bottom-nav__icon" aria-hidden>
          ♡
        </span>
        Saved{savedCount > 0 ? ` (${savedCount})` : ''}
      </button>
      <button
        type="button"
        className={view === 'profile' ? 'is-active' : ''}
        onClick={() => onChange('profile')}
      >
        <span className="bottom-nav__icon" aria-hidden>
          ◉
        </span>
        Taste
      </button>
    </nav>
  )
}
