import { useCallback, useEffect, useState, useSyncExternalStore } from 'react'
import type { EventCategory, UserProfile } from '../types'

const PROFILE_KEY = 'scout.profile'
const SAVED_KEY = 'scout.saved'
const NOTIFIED_KEY = 'scout.notified'

const DEFAULT_PROFILE: UserProfile = {
  displayName: '',
  tastes: [],
  notificationsEnabled: false,
  remindMinutesBefore: 30,
  onboardingComplete: false,
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function writeJson(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value))
}

type Listener = () => void
const listeners = new Set<Listener>()

function emit() {
  listeners.forEach((l) => l())
}

function subscribe(listener: Listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

let profileCache = readJson<UserProfile>(PROFILE_KEY, DEFAULT_PROFILE)
let savedCache = readJson<string[]>(SAVED_KEY, [])
let notifiedCache = readJson<string[]>(NOTIFIED_KEY, [])

function getProfileSnapshot() {
  return profileCache
}

function getSavedSnapshot() {
  return savedCache
}

export function useProfile() {
  const profile = useSyncExternalStore(subscribe, getProfileSnapshot, () => DEFAULT_PROFILE)

  const setProfile = useCallback((next: UserProfile | ((p: UserProfile) => UserProfile)) => {
    profileCache = typeof next === 'function' ? next(profileCache) : next
    writeJson(PROFILE_KEY, profileCache)
    emit()
  }, [])

  const updateProfile = useCallback(
    (partial: Partial<UserProfile>) => {
      setProfile({ ...profileCache, ...partial })
    },
    [setProfile],
  )

  const toggleTaste = useCallback(
    (taste: EventCategory) => {
      const has = profileCache.tastes.includes(taste)
      const tastes = has
        ? profileCache.tastes.filter((t) => t !== taste)
        : [...profileCache.tastes, taste]
      setProfile({ ...profileCache, tastes })
    },
    [setProfile],
  )

  return { profile, setProfile, updateProfile, toggleTaste }
}

export function useSavedEvents() {
  const savedIds = useSyncExternalStore(subscribe, getSavedSnapshot, () => [] as string[])

  const isSaved = useCallback((id: string) => savedCache.includes(id), [])

  const toggleSave = useCallback((id: string) => {
    savedCache = savedCache.includes(id)
      ? savedCache.filter((x) => x !== id)
      : [...savedCache, id]
    writeJson(SAVED_KEY, savedCache)
    emit()
  }, [])

  return { savedIds, isSaved, toggleSave }
}

export function markNotified(eventId: string) {
  if (notifiedCache.includes(eventId)) return
  notifiedCache = [...notifiedCache, eventId]
  writeJson(NOTIFIED_KEY, notifiedCache)
}

export function wasNotified(eventId: string) {
  return notifiedCache.includes(eventId)
}

export function useLocalClock(intervalMs = 30_000) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs])
  return now
}
