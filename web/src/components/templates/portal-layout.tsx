import { useEffect, useRef } from 'react'
import { Outlet, useLocation, useMatch } from 'react-router'
import { Navigation } from '@/components/organisms/navigation'

export function PortalLayout() {
  const { pathname } = useLocation()
  const isCatalog = useMatch('/catalogo')
  const previous = useRef(pathname)
  const main = useRef<HTMLElement>(null)

  useEffect(() => {
    if (previous.current !== pathname) main.current?.focus()
    previous.current = pathname
  }, [pathname])

  return <div className="site">
    <a href="#contenido" className="skip-link">Saltar al contenido</a>
    <Navigation />
    <main id="contenido" ref={main} tabIndex={-1} className={isCatalog ? 'site-main catalog-main' : 'site-main shell'}><Outlet /></main>
    <footer className="site-footer"><div className="shell">SISBIBLIO <span>·</span> Sistema bibliotecario</div></footer>
  </div>
}
