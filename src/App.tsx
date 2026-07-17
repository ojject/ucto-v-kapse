import { useMemo, useState } from 'react'
import { MapDiscover } from './components/MapDiscover'
import { EventSheet } from './components/EventSheet'
import { SavedPanel } from './components/SavedPanel'
import { ProfilePanel } from './components/ProfilePanel'
import { Onboarding } from './components/Onboarding'
import { BottomNav } from './components/BottomNav'
import { ALL_CATEGORIES, CATEGORY_META, CITY, EVENTS, formatEventWhen } from './data/events'
import { useEventNotifications } from './hooks/useEventNotifications'
import { useProfile, useSavedEvents } from './store/persistence'
import type { AppView, EventCategory } from './types'
import './App.css'

export default function App() {
  const { profile, updateProfile, toggleTaste } = useProfile()
  const { savedIds, isSaved, toggleSave } = useSavedEvents()
  const [view, setView] = useState<AppView>('map')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [filter, setFilter] = useState<EventCategory | 'all' | 'for-you'>('all')

  useEventNotifications(savedIds, profile)

  const selected = EVENTS.find((e) => e.id === selectedId) ?? null

  const visibleEvents = useMemo(() => {
    if (filter === 'all') return EVENTS
    if (filter === 'for-you') {
      if (profile.tastes.length === 0) return EVENTS
      return EVENTS.filter((e) => profile.tastes.includes(e.category))
    }
    return EVENTS.filter((e) => e.category === filter)
  }, [filter, profile.tastes])

  const greeting = profile.displayName ? `Hi, ${profile.displayName}` : 'Discover'

  if (!profile.onboardingComplete) {
    return (
      <Onboarding
        profile={profile}
        onToggleTaste={toggleTaste}
        onComplete={(name, enableNotify) => {
          updateProfile({
            displayName: name,
            notificationsEnabled: enableNotify,
            onboardingComplete: true,
            tastes: profile.tastes.length ? profile.tastes : (['music', 'food'] as EventCategory[]),
          })
        }}
      />
    )
  }

  return (
    <div className="app-shell">
      <header className="top-chrome">
        <div className="top-chrome__brand">
          <span className="brand-mark">Scout</span>
          <span className="top-chrome__city">{CITY.name}</span>
        </div>
        <p className="top-chrome__greet">{greeting}</p>
      </header>

      {view === 'map' && (
        <main className="map-stage">
          <MapDiscover
            events={visibleEvents}
            tastes={profile.tastes}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />

          <div className="filter-rail" role="toolbar" aria-label="Filter events">
            <button
              type="button"
              className={filter === 'all' ? 'is-active' : ''}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              type="button"
              className={filter === 'for-you' ? 'is-active' : ''}
              onClick={() => setFilter('for-you')}
            >
              For you
            </button>
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={filter === cat ? 'is-active' : ''}
                onClick={() => setFilter(cat)}
              >
                {CATEGORY_META[cat].label}
              </button>
            ))}
          </div>

          {!selected && (
            <div className="peek-rail">
              {visibleEvents.slice(0, 6).map((event) => (
                <button
                  key={event.id}
                  type="button"
                  className="peek-card"
                  onClick={() => setSelectedId(event.id)}
                >
                  <span
                    className="peek-card__swatch"
                    style={{ background: event.imageGradient }}
                    aria-hidden
                  />
                  <span className="peek-card__body">
                    <span className="peek-card__when">{formatEventWhen(event.startsAt)}</span>
                    <span className="peek-card__title">{event.title}</span>
                    <span className="peek-card__venue">{event.venue}</span>
                  </span>
                </button>
              ))}
            </div>
          )}

          {selected && (
            <EventSheet
              event={selected}
              saved={isSaved(selected.id)}
              matched={profile.tastes.includes(selected.category)}
              onClose={() => setSelectedId(null)}
              onToggleSave={() => toggleSave(selected.id)}
            />
          )}
        </main>
      )}

      {view === 'saved' && (
        <main className="page-stage">
          <SavedPanel
            savedIds={savedIds}
            tastes={profile.tastes}
            onOpenEvent={(id) => {
              setSelectedId(id)
              setView('map')
            }}
            onUnsave={(id) => {
              if (isSaved(id)) toggleSave(id)
            }}
          />
        </main>
      )}

      {view === 'profile' && (
        <main className="page-stage">
          <ProfilePanel
            profile={profile}
            onUpdate={updateProfile}
            onToggleTaste={toggleTaste}
          />
        </main>
      )}

      <BottomNav view={view} savedCount={savedIds.length} onChange={setView} />
    </div>
  )
}
