import { useCallback } from 'react'
import { useSearchParams } from 'react-router'
import { EmptyState, Loading, QueryError } from '@/components/molecules/query-feedback'
import { WorkCard } from '@/components/molecules/work-card'
import { CatalogSearch } from '@/components/organisms/catalog-search'
import { searchFields, searchWorks } from '@/features/catalogo/api'
import { useResource } from '@/lib/api/use-resource'

export function CatalogPage() {
  const [params, setParams] = useSearchParams()
  const applied = new URLSearchParams()
  for (const { name } of searchFields) {
    const value = params.get(name)?.trim()
    if (value) applied.set(name, value)
  }
  const query = applied.toString()
  const load = useCallback((signal: AbortSignal) => searchWorks(query, signal), [query])
  const { state, reload } = useResource(query, load)

  return <>
    <section className="catalog-intro" aria-labelledby="catalog-title" data-filtered={query ? 'true' : undefined}>
      <div className="catalog-hero">
        <div className="shell hero-copy">
          <h1 id="catalog-title">Catálogo <span>bibliográfico</span></h1>
          <p>Busca obras y consulta la disponibilidad de sus ejemplares.</p>
        </div>
      </div>
      <div className="shell catalog-search-area">
        <CatalogSearch query={query} onSearch={value => setParams(value)} />
      </div>
    </section>
    <section className="shell catalog-results" aria-labelledby="results-title">
      <div className="section-heading">
        <h2 id="results-title">{query ? 'Resultados de búsqueda' : 'Obras del catálogo'}</h2>
        <p role="status" aria-atomic="true">{state.status === 'success' &&
          `${state.data.results.length} ${state.data.results.length === 1 ? 'obra' : 'obras'}`}</p>
      </div>
      {state.status === 'loading' && <Loading label="Consultando el catálogo…" catalog />}
      {state.status === 'error' && <QueryError error={state.error} retry={reload} />}
      {state.status === 'success' && (state.data.results.length
        ? <ul role="list" className="catalog-list">{state.data.results.map(work => <WorkCard key={work.id} work={work} query={query} />)}</ul>
        : <EmptyState title={state.data.message || 'No hay obras para mostrar'} />)}
    </section>
  </>
}
