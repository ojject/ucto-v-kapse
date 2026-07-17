import type { CSSProperties } from 'react'
import { ALL_CATEGORIES, CATEGORY_META } from '../data/events'
import { requestNotificationPermission } from '../hooks/useEventNotifications'
import type { UserProfile } from '../types'

interface ProfilePanelProps {
  profile: UserProfile
  onUpdate: (partial: Partial<UserProfile>) => void
  onToggleTaste: (taste: UserProfile['tastes'][number]) => void
}

export function ProfilePanel({ profile, onUpdate, onToggleTaste }: ProfilePanelProps) {
  const enableNotifications = async () => {
    const ok = await requestNotificationPermission()
    onUpdate({ notificationsEnabled: ok })
  }

  return (
    <section className="panel panel--profile">
      <header className="panel__header">
        <h2>Your taste</h2>
        <p>Shape what Scout highlights on the map and what we remind you about.</p>
      </header>

      <label className="field">
        <span className="field__label">Display name</span>
        <input
          type="text"
          value={profile.displayName}
          placeholder="How should we greet you?"
          onChange={(e) => onUpdate({ displayName: e.target.value })}
        />
      </label>

      <div className="taste-block">
        <h3>Interests</h3>
        <p className="taste-block__hint">Pick a few — matched events glow on the map.</p>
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

      <div className="notify-block">
        <h3>Reminders</h3>
        <p className="taste-block__hint">
          Browser push when a saved event is about to start. Allow notifications on this device.
        </p>

        <div className="notify-row">
          <label className="toggle">
            <input
              type="checkbox"
              checked={profile.notificationsEnabled}
              onChange={async (e) => {
                if (e.target.checked) {
                  await enableNotifications()
                } else {
                  onUpdate({ notificationsEnabled: false })
                }
              }}
            />
            <span>Notify me before saved events</span>
          </label>
        </div>

        <label className="field">
          <span className="field__label">Remind me</span>
          <select
            value={profile.remindMinutesBefore}
            onChange={(e) => onUpdate({ remindMinutesBefore: Number(e.target.value) })}
            disabled={!profile.notificationsEnabled}
          >
            <option value={5}>5 minutes before</option>
            <option value={15}>15 minutes before</option>
            <option value={30}>30 minutes before</option>
            <option value={60}>1 hour before</option>
            <option value={120}>2 hours before</option>
          </select>
        </label>

        {profile.notificationsEnabled && (
          <p className="notify-status">
            Notifications on · tip: save “Sunset Jazz on the Vltava” to try a near-term reminder.
          </p>
        )}
      </div>
    </section>
  )
}
