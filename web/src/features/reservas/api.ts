export type ReservationStatus = 'pending' | 'ready' | 'completed' | 'expired' | 'canceled'

export type Reservation = {
  id: number
  work_id: number
  work_title: string | null
  status: ReservationStatus
  created_at: string | null
  ready_until: string | null
  copy_id: number | null
}

export function isActive(reservation: Reservation) {
  return reservation.status === 'pending' || reservation.status === 'ready'
}

export function libraryDate(value: string) {
  // Attach UTC to zone-less wall times to preserve their library clock value.
  const wallTime = !/(?:Z|[+-]\d{2}:?\d{2})$/i.test(value)
  const date = new Date(wallTime ? `${value}Z` : value)
  return new Intl.DateTimeFormat('es', {
    dateStyle: 'medium', timeStyle: 'short', timeZone: wallTime ? 'UTC' : 'America/La_Paz',
  }).format(date)
}
