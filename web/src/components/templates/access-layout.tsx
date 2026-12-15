import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Card } from '@/components/ui/card'

export function AccessLayout({ children }: { children: ReactNode }) {
  return <div className="access-layout">
    <Link to="/catalogo" className="back-link"><ArrowLeft size={16} aria-hidden="true" />Volver al catálogo</Link>
    <div className="access-panel">
      <div className="access-photo" aria-hidden="true" />
      <Card className="access-card">
        <h1>Iniciar sesión</h1>
        <p className="intro">Ingresa con tu cuenta de la biblioteca.</p>
        {children}
      </Card>
    </div>
  </div>
}
