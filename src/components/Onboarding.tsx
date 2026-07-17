import type { CSSProperties } from 'react'
import { ALL_CATEGORIES, CATEGORY_META } from '../data/events'
import { requestNotificationPermission } from '../hooks/useEventNotifications'
import type { EventCategory, UserProfile } from '../types'

interface OnboardingProps {
  profile: UserProfile
  onToggleTaste: (taste: EventCategory) => void
  onComplete: (name: string, enableNotify: boolean) => void
}

export function Onboarding({ profile, onToggleTaste, onComplete }: OnboardingProps) {
  return (
    <div className="onboarding">
      <div className="onboarding__glow" aria-hidden />
      <div className="onboarding__card">
        <p className="brand-mark">Scout</p>
        <h1>Find what is happening around you</h1>
        <p className="onboarding__lede">
          A living map of city events — save what you love, get nudged when it starts, and tune the
          map to your taste.
        </p>

        <label className="field">
          <span className="field__label">Your name</span>
          <input
            id="onboard-name"
            type="text"
            placeholder="Alex"
            defaultValue={profile.displayName}
            autoComplete="nickname"
          />
        </label>

        <div className="taste-block">
          <h2>What are you into?</h2>
          <div className="taste-grid">
            {ALL_CATEGORIES.map((cat) => {
              const meta = CATEGORY_META[cat]
              const active = profile.tastes.includes(cat)
              return (
                <button
                  key={cat}
                  type="button"
                  className={`taste-chip ${active ? 'is-active' : ''}`}
                  style={
                    active
                      ? ({ '--chip': meta.color } as CSSProperties)
                      : undefined
                  }
                  onClick={() => onToggleTaste(cat)}
                  aria-pressed={active}
                >
                  <span aria-hidden>{meta.emoji}</span> {meta.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="onboarding__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={async () => {
              const nameInput = document.getElementById('onboard-name') as HTMLInputElement
              const name = nameInput?.value.trim() || 'Explorer'
              const ok = await requestNotificationPermission()
              onComplete(name, ok)
            }}
          >
            Open the map
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => {
              const nameInput = document.getElementById('onboard-name') as HTMLInputElement
              const name = nameInput?.value.trim() || 'Explorer'
              onComplete(name, false)
            }}
          >
            Skip notifications
          </button>
        </div>
      </div>
    </div>
  )
}
