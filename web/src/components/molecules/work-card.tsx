import { ArrowUpRight, BookText } from 'lucide-react'
import { Link } from 'react-router'
import { Availability } from '@/components/atoms/status-badge'
import type { Work } from '@/features/catalogo/api'

export function WorkCard({ work, query }: { work: Work; query: string }) {
  const titleId = `catalog-work-${work.id}`
  const statusId = `${titleId}-availability`
  return <li>
    <Link to={`/catalogo/${work.id}`} state={{ catalogQuery: query }} className="work-card" aria-labelledby={titleId} aria-describedby={statusId}>
      <div className="work-card-top" id={statusId}>
        <BookText className="work-symbol" size={25} strokeWidth={1.6} aria-hidden="true" />
        <Availability available={work.available} />
      </div>
      <div className="work-card-info">
        <h3 id={titleId}>{work.title}</h3>
        <p className="work-byline">{work.author}{work.year !== null && ` · ${work.year}`}</p>
        {work.subjects.length > 0 && <p className="work-subjects">{work.subjects.join(', ')}</p>}
      </div>
      <ArrowUpRight className="work-arrow" size={19} aria-hidden="true" />
    </Link>
  </li>
}
