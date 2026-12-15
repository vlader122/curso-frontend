import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { searchFields } from '@/features/catalogo/api'

const [general, ...filters] = searchFields

function readValues(query: string) {
  const params = new URLSearchParams(query)
  return Object.fromEntries(searchFields.map(({ name }) => [name, params.get(name) ?? '']))
}

export function CatalogSearch({ query, onSearch }: { query: string; onSearch: (value: URLSearchParams) => void }) {
  const input = useRef<HTMLInputElement>(null)
  const [values, setValues] = useState(() => readValues(query))
  const hasFilters = filters.some(({ name }) => new URLSearchParams(query).has(name))
  const [expanded, setExpanded] = useState(hasFilters)

  useEffect(() => setValues(readValues(query)), [query])
  useEffect(() => {
    if (hasFilters) setExpanded(true)
  }, [hasFilters])

  function submit(event: FormEvent) {
    event.preventDefault()
    const next = new URLSearchParams()
    for (const { name } of searchFields) {
      if (values[name].trim()) next.set(name, values[name].trim())
    }
    onSearch(next)
  }

  return <form role="search" aria-label="Buscar obras" onSubmit={submit} className="catalog-search">
    <Label htmlFor="catalog-q" className="sr-only">{general.label}</Label>
    <div className="search-row">
      <div className="search-control">
        <Search size={19} aria-hidden="true" />
        <Input ref={input} type="search" id="catalog-q" enterKeyHint="search" placeholder="Título, autor, materia o ISBN" value={values.q}
          onChange={event => setValues({ ...values, q: event.target.value })} />
      </div>
      <Button type="submit">Buscar</Button>
      <Button variant="outline" aria-expanded={expanded} aria-controls="catalog-filters" onClick={() => setExpanded(!expanded)}>
        <SlidersHorizontal size={17} aria-hidden="true" />Filtros
      </Button>
    </div>
    <div id="catalog-filters" className="catalog-filters" hidden={!expanded}>
      {filters.map(({ name, label }) => <div key={name} className="field">
        <Label htmlFor={`catalog-${name}`}>{label}</Label>
        <Input id={`catalog-${name}`} value={values[name]} onChange={event => setValues({ ...values, [name]: event.target.value })} />
      </div>)}
    </div>
    {(query || Object.values(values).some(Boolean)) && <button type="button" className="clear-search" onClick={() => {
      input.current?.focus()
      setValues(readValues(''))
      onSearch(new URLSearchParams())
    }}><X size={15} aria-hidden="true" />Limpiar búsqueda</button>}
  </form>
}
