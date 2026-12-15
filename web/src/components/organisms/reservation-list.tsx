import { ArrowUpRight, Bookmark } from 'lucide-react'
import { useId, useRef } from 'react'
import { Link } from 'react-router'
import { StatusBadge } from '@/components/atoms/status-badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { isActive, libraryDate, type Reservation } from '@/features/reservas/api'

function CancelControl({ reservation, disabled, onCancel }: { reservation: Reservation; disabled: boolean; onCancel: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descriptionId = useId()
  return <>
    <Button variant="outline" disabled={disabled} onClick={() => dialog.current?.showModal()}>
      Cancelar reserva<span className="sr-only"> de {reservation.work_title ?? `la obra ${reservation.work_id}`}</span>
    </Button>
    <dialog className="confirm-dialog" ref={dialog} aria-labelledby={titleId} aria-describedby={descriptionId}
      onClose={event => {
        const element = event.currentTarget
        const confirmed = element.returnValue === 'confirm'
        element.returnValue = ''
        if (confirmed) onCancel()
      }}>
      <h1 id={titleId}>¿Cancelar la reserva?</h1>
      <p id={descriptionId}>Perderás tu lugar en la cola de {reservation.work_title ?? `la obra ${reservation.work_id}`}.</p>
      <form method="dialog" className="dialog-actions">
        <Button variant="outline" type="submit" value="keep" autoFocus>Mantener reserva</Button>
        <Button variant="destructive" type="submit" value="confirm">Sí, cancelar</Button>
      </form>
    </dialog>
  </>
}

export function ReservationList({ reservations, pendingId, onCancel }: {
  reservations: Reservation[]; pendingId: number | null; onCancel: (id: number) => void
}) {
  return <ul className="reservation-list">{reservations.map(reservation => <li key={reservation.id}>
    <Card className="reservation-row">
      <div className="reservation-symbol"><Bookmark size={22} aria-hidden="true" /></div>
      <div className="reservation-info">
        <h2><Link to={`/catalogo/${reservation.work_id}`}>{reservation.work_title ?? `Obra ${reservation.work_id}`} <ArrowUpRight size={15} aria-hidden="true" /></Link></h2>
        <div className="reservation-meta">
          <StatusBadge status={reservation.status} />
          {reservation.status === 'ready' && reservation.ready_until &&
            <span>Recoger hasta el <time dateTime={reservation.ready_until}>{libraryDate(reservation.ready_until)}</time></span>}
        </div>
      </div>
      {pendingId === reservation.id ? <span role="status">Cancelando…</span>
        : isActive(reservation) && <CancelControl reservation={reservation} disabled={pendingId !== null} onCancel={() => onCancel(reservation.id)} />}
    </Card>
  </li>)}</ul>
}
