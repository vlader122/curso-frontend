import { ArrowRight, Eye, EyeOff } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ApiError, errorMessage } from '@/lib/api/client'

type Field = 'email' | 'password'
type FieldErrors = Partial<Record<Field, string>>

function validate(input: HTMLInputElement) {
  if (input.validity.valueMissing) {
    return input.name === 'email' ? 'Ingresa tu correo electrónico.' : 'Ingresa tu contraseña.'
  }
  if (input.validity.typeMismatch) return 'Ingresa un correo electrónico válido.'
  return undefined
}

export function LoginForm({ onLogin }: { onLogin: (email: string, password: string) => Promise<void> }) {
  const email = useRef<HTMLInputElement>(null)
  const password = useRef<HTMLInputElement>(null)
  const submitted = useRef(false)
  const [visible, setVisible] = useState(false)
  const [pending, setPending] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [announcement, setAnnouncement] = useState('')
  const [failure, setFailure] = useState('')

  function update(input: HTMLInputElement, announce = false) {
    const field = input.name as Field
    if (!announce && !errors[field]) return
    const message = validate(input)
    setErrors(values => ({ ...values, [field]: message }))
    setAnnouncement(announce && message ? message : '')
  }

  function showErrors(next: FieldErrors) {
    setErrors(next)
    requestAnimationFrame(() => {
      if (next.email) email.current?.focus()
      else if (next.password) password.current?.focus()
    })
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitted.current) return
    const emailInput = email.current!
    const passwordInput = password.current!
    const next = { email: validate(emailInput), password: validate(passwordInput) }
    setFailure('')
    setAnnouncement('')
    showErrors(next)
    if (next.email || next.password) return

    submitted.current = true
    setPending(true)
    try {
      await onLogin(emailInput.value.trim(), passwordInput.value)
    } catch (error) {
      if (error instanceof ApiError && error.status === 422) {
        const fields = Object.fromEntries(error.fields.map(({ field, message }) => [field, message]))
        showErrors(fields)
      }
      setFailure(error instanceof ApiError && error.status === 401
        ? 'Correo o contraseña incorrectos.'
        : errorMessage(error))
    } finally {
      submitted.current = false
      setPending(false)
    }
  }

  return <form noValidate onSubmit={submit} className="login-form">
    <p className="sr-only" aria-live="polite">{announcement}</p>
    {failure && <Alert className="error-alert">{failure}</Alert>}
    <div className="field">
      <Label htmlFor="login-email">Correo electrónico</Label>
      <Input id="login-email" name="email" ref={email} type="email" autoComplete="username" enterKeyHint="next"
        spellCheck={false} placeholder="nombre@universidad.edu" required readOnly={pending}
        aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'login-email-error' : undefined}
        onBlur={event => update(event.currentTarget, true)} onChange={event => update(event.currentTarget)} />
      {errors.email && <p id="login-email-error" className="field-error">{errors.email}</p>}
    </div>
    <div className="field">
      <Label htmlFor="login-password">Contraseña</Label>
      <div className="password-field">
        <Input id="login-password" name="password" ref={password} type={visible ? 'text' : 'password'}
          autoComplete="current-password" enterKeyHint="go" required readOnly={pending}
          aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? 'login-password-error' : undefined}
          onBlur={event => update(event.currentTarget, true)} onChange={event => update(event.currentTarget)} />
        <Button variant="ghost" className="password-toggle" aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          onClick={() => setVisible(value => !value)}>
          {visible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
        </Button>
      </div>
      {errors.password && <p id="login-password-error" className="field-error">{errors.password}</p>}
    </div>
    <Button type="submit" className="login-submit" disabled={pending}>
      {pending ? 'Iniciando sesión…' : 'Iniciar sesión'}<ArrowRight size={17} aria-hidden="true" />
    </Button>
    <span role="status" className="sr-only">{pending && 'Iniciando sesión…'}</span>
  </form>
}
