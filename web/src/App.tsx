import { Link, Navigate, Route, Routes } from 'react-router'
import { EmptyState } from '@/components/molecules/query-feedback'
import { PortalLayout } from '@/components/templates/portal-layout'
import { buttonVariants } from '@/components/ui/button'
import { SessionProvider } from '@/features/sesion/session'
import { CatalogPage } from '@/pages/catalog-page'
import { LoginPage } from '@/pages/login-page'
import { ReservationsPage } from '@/pages/reservations-page'
import { WorkPage } from '@/pages/work-page'

export function App() {
  return <SessionProvider>
    <Routes>
      <Route element={<PortalLayout />}>
        <Route index element={<Navigate to="/catalogo" replace />} />
        <Route path="catalogo" element={<CatalogPage />} />
        <Route path="catalogo/:obraId" element={<WorkPage />} />
        <Route path="iniciar-sesion" element={<LoginPage />} />
        <Route path="mis-reservas" element={<ReservationsPage />} />
        <Route path="*" element={<EmptyState title="No se encontró la página"><Link to="/catalogo" className={buttonVariants()}>Ir al catálogo</Link></EmptyState>} />
      </Route>
    </Routes>
  </SessionProvider>
}
