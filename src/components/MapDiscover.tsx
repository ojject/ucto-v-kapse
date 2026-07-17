import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import { CATEGORY_META, CITY } from '../data/events'
import type { CityEvent, EventCategory } from '../types'
import 'leaflet/dist/leaflet.css'

function createMarkerIcon(color: string, matched: boolean, selected: boolean) {
  const size = selected ? 36 : matched ? 30 : 24
  const ring = selected ? '3px solid #fff' : matched ? '2px solid rgba(255,255,255,0.9)' : 'none'
  const opacity = matched ? 1 : 0.55
  return L.divIcon({
    className: 'scout-marker',
    html: `<span style="
      display:block;
      width:${size}px;
      height:${size}px;
      border-radius:50% 50% 50% 4px;
      transform:rotate(-45deg);
      background:${color};
      opacity:${opacity};
      border:${ring};
      box-shadow:0 6px 16px rgba(20,32,28,0.28);
    "></span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size],
  })
}

function FlyToSelected({ event }: { event: CityEvent | null }) {
  const map = useMap()
  useEffect(() => {
    if (event) {
      map.flyTo([event.lat, event.lng], Math.max(map.getZoom(), 14), { duration: 0.7 })
    }
  }, [event, map])
  return null
}

interface MapDiscoverProps {
  events: CityEvent[]
  tastes: EventCategory[]
  selectedId: string | null
  onSelect: (id: string) => void
}

export function MapDiscover({ events, tastes, selectedId, onSelect }: MapDiscoverProps) {
  return (
    <MapContainer
      center={[CITY.center.lat, CITY.center.lng]}
      zoom={CITY.zoom}
      className="map-canvas"
      zoomControl={false}
      attributionControl={false}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        attribution='&copy; OpenStreetMap &copy; CARTO'
      />
      <FlyToSelected event={events.find((e) => e.id === selectedId) ?? null} />
      {events.map((event) => {
        const matched = tastes.length === 0 || tastes.includes(event.category)
        const meta = CATEGORY_META[event.category]
        const selected = event.id === selectedId
        return (
          <Marker
            key={event.id}
            position={[event.lat, event.lng]}
            icon={createMarkerIcon(meta.color, matched, selected)}
            opacity={matched ? 1 : 0.5}
            eventHandlers={{
              click: () => onSelect(event.id),
            }}
          >
            <Popup>
              <strong>{event.title}</strong>
              <br />
              {event.venue}
            </Popup>
          </Marker>
        )
      })}
    </MapContainer>
  )
}
