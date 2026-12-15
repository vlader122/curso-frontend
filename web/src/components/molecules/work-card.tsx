import { BookText, ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { Availability } from '@/components/atoms/status-badge'
import type { Work } from '@/features/catalogo/api'

export function WorkCard({ work, query }: { work: Work; query: string }) {
  return <li>
    <Link to={`/catalogo/${work.id}`} state={{ catalogQuery: query }} className="work-row">
      <BookText className="work-symbol" size={30} strokeWidth={1.6} aria-hidden="true" />
      <h3>{work.title}</h3>
      <p className="work-byline">{work.author}{work.year !== null && ` · ${work.year}`}</p>
      <p className="work-subjects">{work.subjects.join(', ')}</p>
      <Availability available={work.available} />
      <ChevronRight className="work-chevron" size={20} aria-hidden="true" />
    </Link>
  </li>
}
