// FINISHED EXAMPLE. Read this before you start the tasks.
//
// A component is a function that returns JSX. It gets its data through
// props. Here the parent passes one prop called `service`:
//
//   <ServiceCard service={{ id: 1, name: 'Cornrows', priceKsh: 1200, minutes: 90 }} />
//
// We "destructure" it straight away: ({ service }).

import { formatKsh } from '../utils/format.js'

export default function ServiceCard({ service }) {
  return (
    <article className="card">
      <h3>{service.name}</h3>
      <p className="price">{formatKsh(service.priceKsh)}</p>
      <p className="muted">{service.minutes} minutes</p>
    </article>
  )
}
