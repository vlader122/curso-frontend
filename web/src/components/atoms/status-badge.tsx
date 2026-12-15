import { Badge } from '@/components/ui/badge'
import type { CopyStatus } from '@/features/catalogo/api'
import type { ReservationStatus } from '@/features/reservas/api'

const labels = {
  available: ['Disponible', 'status-green'],
  unavailable: ['Sin disponibilidad', ''],
  unknown: ['Disponibilidad sin confirmar', ''],
  loaned: ['Prestado', 'status-amber'],
  reserved: ['Apartado', 'status-amber'],
  out_of_service: ['Fuera de servicio', ''],
  pending: ['En cola', 'status-amber'],
  ready: ['Lista para recoger', 'status-green'],
  completed: ['Recogida', 'status-green'],
  expired: ['Vencida', ''],
  canceled: ['Cancelada', ''],
} satisfies Record<CopyStatus | ReservationStatus | 'unavailable' | 'unknown', string[]>

export function StatusBadge({ status }: { status: keyof typeof labels }) {
  const [label, style] = labels[status]
  return <Badge className={style}><span className="status-dot" aria-hidden="true" />{label}</Badge>
}

export function Availability({ available }: { available: boolean | null }) {
  return <StatusBadge status={available === null ? 'unknown' : available ? 'available' : 'unavailable'} />
}
