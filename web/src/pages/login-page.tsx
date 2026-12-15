import { Navigate, useSearchParams } from 'react-router'
import { LoginForm } from '@/components/organisms/login-form'
import { AccessLayout } from '@/components/templates/access-layout'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { safeDestination } from '@/features/sesion/routes'
import { useSession } from '@/features/sesion/session'
import { Loading } from '@/components/molecules/query-feedback'

export function LoginPage() {
  const [query] = useSearchParams()
  const { state, login, retry } = useSession()
  if (state.status === 'authenticated') return <Navigate to={safeDestination(query.get('volver'))} replace />

  return <AccessLayout>
    {state.status === 'expired' && <Alert role="status">Tu sesión venció. Vuelve a ingresar para continuar.</Alert>}
    {state.status === 'checking' ? <Loading label="Verificando tu sesión…" /> : <>
      {state.status === 'unavailable' && <Alert className="error-alert">
        No pudimos verificar tu sesión. <Button variant="outline" onClick={retry}>Reintentar</Button>
      </Alert>}
      <LoginForm onLogin={login} />
    </>}
  </AccessLayout>
}
