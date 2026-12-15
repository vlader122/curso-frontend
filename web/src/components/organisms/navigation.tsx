import { Landmark, LogOut } from 'lucide-react'
import { Link, NavLink } from 'react-router'
import { Button, buttonVariants } from '@/components/ui/button'
import { useSession } from '@/features/sesion/session'

export function Navigation() {
  const { state, logout } = useSession()

  function signOut() {
    logout()
    window.location.replace('/catalogo')
  }

  return <header className="site-header">
    <div className="shell header-inner">
      <Link to="/catalogo" className="brand" aria-label="SISBIBLIO, catálogo">
        <Landmark className="brand-icon" strokeWidth={1.65} aria-hidden="true" />
        <span>SISBIBLIO</span>
      </Link>
      <nav className="site-nav" aria-label="Navegación principal">
        <NavLink to="/catalogo" className="nav-link">Catálogo</NavLink>
        <NavLink to="/mis-reservas" className="nav-link">Mis reservas</NavLink>
      </nav>
      <div className="account">
        {state.status === 'authenticated' ? <>
          <span className="account-name">{state.user.name}</span>
          <Button variant="outline" onClick={signOut}>
            <LogOut size={15} aria-hidden="true" /><span>Salir</span>
          </Button>
        </> : <Link className={buttonVariants({ variant: 'outline' })} to="/iniciar-sesion">
          Iniciar sesión
        </Link>}
      </div>
    </div>
  </header>
}
