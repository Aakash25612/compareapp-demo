import { WireCard } from '../components/Wireframe'
import { alerts } from '../data/mockData'

export default function AlertsPage() {
  return (
    <div className="screen">
      <h1 className="wire-h2">Alerts</h1>
      <p className="wire-small muted">Comparisons & confidence updates</p>
      {alerts.map((a) => (
        <WireCard key={a.id} className={a.read ? '' : 'unread'}>
          <div className="alert-row">
            <span className={`alert-type type-${a.type}`}>{a.type}</span>
            {!a.read && <span className="unread-dot" />}
          </div>
          <p>{a.message}</p>
          <span className="wire-small muted">{a.time}</span>
        </WireCard>
      ))}
    </div>
  )
}
