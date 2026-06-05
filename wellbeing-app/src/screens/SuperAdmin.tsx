import { useState } from 'react'
import { Icon, Button, Badge, Stat, Avatar } from '../ui'
import { SA_ORGS, QUESTION_SETS, STATEMENTS } from '../data'

export function SuperAdmin() {
  const [tab, setTab] = useState('orgs')
  const tabs = [
    { id: 'orgs', label: 'Organisations', icon: 'building' },
    { id: 'users', label: 'Users', icon: 'users' },
    { id: 'reviews', label: 'Reviews & submissions', icon: 'clipboard' },
    { id: 'sets', label: 'Question sets', icon: 'layers' },
    { id: 'questions', label: 'Questions', icon: 'list' },
    { id: 'exports', label: 'Global exports', icon: 'database' },
  ]
  return (
    <div className="appwrap">
      <div className="pagehead">
        <div>
          <div className="crumbs"><span>DSC administration</span><span className="sep">/</span><span>Platform</span></div>
          <h1 className="ttl">Superadmin</h1>
          <p className="sub">Manage organisations, people, reviews and the shared question library across the platform.</p>
        </div>
        <Button variant="ghost" icon="download">Global export</Button>
      </div>
      <div className="kpi-strip" style={{ marginBottom: 24 }}>
        <Stat icon="building" label="Organisations" value={SA_ORGS.length} meta="4 active · 1 trial" />
        <Stat icon="users" label="Total people" value="113" meta="across all organisations" />
        <Stat icon="clipboard" label="Reviews run" value="11" meta="3 open right now" />
        <Stat icon="layers" label="Question sets" value="8" meta="42 statements live" />
      </div>
      <div className="tabs">
        {tabs.map((t) => <button key={t.id} className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}><Icon name={t.icon} size={15} style={{ verticalAlign: '-2px', marginRight: 6 }} />{t.label}</button>)}
      </div>

      {tab === 'orgs' && (
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>Organisation</th><th>Type</th><th>People</th><th>Reviews</th><th>Status</th><th>Joined</th><th></th></tr></thead>
            <tbody>
              {SA_ORGS.map((o, i) => (
                <tr key={i}>
                  <td><div className="row" style={{ gap: 11 }}><Avatar name={o.name} tone="orange" /><span className="who">{o.name}</span></div></td>
                  <td className="muted" style={{ fontSize: 13.5 }}>{o.type}</td>
                  <td className="muted">{o.people}</td>
                  <td className="muted">{o.reviews}</td>
                  <td><Badge kind={o.status === 'Active' ? 'active' : 'pending'} dot>{o.status}</Badge></td>
                  <td className="muted">{o.joined}</td>
                  <td><div className="rowactions"><Button variant="subtle" size="sm">Manage</Button><Button variant="quiet" size="sm"><Icon name="dots" size={16} /></Button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'sets' && (
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>#</th><th>Question set</th><th>Statements</th><th>Avg. time</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {QUESTION_SETS.map((q) => (
                <tr key={q.id}>
                  <td className="muted">{q.n}</td>
                  <td><div className="row" style={{ gap: 10 }}><Icon name={q.icon} size={17} style={{ color: 'var(--navy)' }} /><span className="who">{q.title}</span></div></td>
                  <td className="muted">{STATEMENTS[q.id].length}</td>
                  <td className="muted">~{q.mins} min</td>
                  <td><Badge kind="active" dot>Active</Badge></td>
                  <td><div className="rowactions"><Button variant="subtle" size="sm" icon="edit">Edit</Button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'questions' && (
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>Statement</th><th>Question set</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {QUESTION_SETS.flatMap((q) => STATEMENTS[q.id].map((s, j) => (
                <tr key={q.id + j}>
                  <td style={{ maxWidth: 460 }}>{s}</td>
                  <td className="muted">{q.title}</td>
                  <td><Badge kind="active" dot>Live</Badge></td>
                  <td><div className="rowactions"><Button variant="quiet" size="sm"><Icon name="edit" size={15} /></Button></div></td>
                </tr>
              ))).slice(0, 10)}
            </tbody>
          </table>
          <div className="muted" style={{ padding: '14px 18px', fontSize: 13.5, borderTop: '1px solid var(--divider)' }}>Showing 10 of 42 statements</div>
        </div>
      )}

      {['users', 'reviews', 'exports'].includes(tab) && (
        <div className="card pad" style={{ textAlign: 'center', padding: '48px 24px' }}>
          <div className="avatar" style={{ width: 52, height: 52, borderRadius: 12, margin: '0 auto 14px' }}><Icon name={tabs.find((t) => t.id === tab)!.icon} size={24} /></div>
          <h3 style={{ fontSize: 18, margin: '0 0 6px' }}>{tabs.find((t) => t.id === tab)!.label}</h3>
          <p className="muted" style={{ maxWidth: 420, margin: '0 auto' }}>
            {tab === 'users' && 'A searchable, platform-wide list of every account, with role and organisation. Superadmins can reset access and reassign admins here.'}
            {tab === 'reviews' && 'Every review and submission count across all organisations, with status and expiry, for support and oversight only. Individual answers are never visible.'}
            {tab === 'exports' && 'Generate anonymised, platform-wide exports (CSV / XLSX) for sector research and DSC reporting.'}
          </p>
        </div>
      )}
    </div>
  )
}
