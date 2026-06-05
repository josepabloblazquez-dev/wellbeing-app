import { useState } from 'react'
import { Icon, Button, Badge, Field, Notice, Stat, ScoreBar, Progress, Avatar, Delta, Modal, bandOf, BAND_LABEL } from '../ui'
import { SpotPrivacy } from '../art'
import { toast } from '../toast'
import { useGo } from '../nav'
import { ORG, REVIEWS, USERS, QUESTION_SETS, CATEGORY_RESULTS, type CategoryResult, type ReviewD } from '../data'

export function ReviewSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="row" style={{ gap: 8 }}>
      <Icon name="clipboard" size={18} style={{ color: 'var(--navy)' }} />
      <select className="select" style={{ width: 'auto', minWidth: 240, fontWeight: 600 }} value={value} onChange={(e) => onChange(e.target.value)}>
        {REVIEWS.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
      </select>
    </div>
  )
}

export function AdminOnboarding() {
  const go = useGo()
  const tasks = [
    { icon: 'clipboard', t: 'Create your first review', d: 'Set a name and closing date, all eight wellbeing areas are included automatically.', cta: 'Create review', route: 'admin/create' },
    { icon: 'userPlus', t: 'Invite your team', d: 'Add staff, volunteers and trustees by email. They each get a secure link to take part.', cta: 'Invite people', route: 'admin/users' },
    { icon: 'eyeOff', t: 'Reassure people it is confidential', d: 'Results are aggregated only, and stay hidden until at least five people respond.', cta: 'See what people get', route: 'help' },
  ]
  return (
    <div className="appwrap">
      <div className="crumbs"><span>Riverside Mind</span><span className="sep">/</span><span>Getting started</span></div>
      <h1 className="ttl" style={{ marginBottom: 4 }}>Welcome to The Wellbeing App, Amara</h1>
      <p className="sub" style={{ marginBottom: 24 }}>Your organisation is set up. Here are three quick steps to run your first wellbeing review.</p>
      <div className="stack" style={{ gap: 14 }}>
        {tasks.map((t, i) => (
          <div className="card pad" key={i} style={{ display: 'grid', gridTemplateColumns: '52px 1fr auto', gap: 18, alignItems: 'center' }}>
            <div className="avatar" style={{ width: 48, height: 48, borderRadius: 12 }}><Icon name={t.icon} size={22} /></div>
            <div>
              <div className="row" style={{ gap: 9 }}><span style={{ fontWeight: 700, color: 'var(--navy)', fontSize: 12.5 }}>STEP {i + 1}</span></div>
              <h3 style={{ margin: '2px 0 4px', fontSize: 18 }}>{t.t}</h3>
              <p className="muted" style={{ margin: 0, fontSize: 14.5, maxWidth: 560 }}>{t.d}</p>
            </div>
            <Button variant={i === 0 ? 'primary' : 'ghost'} iconRight="arrow" onClick={() => go(t.route)}>{t.cta}</Button>
          </div>
        ))}
      </div>
      <div className="card pad" style={{ marginTop: 16, background: 'var(--navy-50)', borderColor: 'var(--navy-100)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <span className="muted" style={{ fontSize: 14 }}>Want to see what a live organisation looks like with results in?</span>
        <Button variant="ghost" size="sm" iconRight="arrow" onClick={() => go('admin/dashboard')}>Explore with sample data</Button>
      </div>
    </div>
  )
}

function HighlightCard({ title, tone, icon, items, field, suffix, note }:
  { title: string; tone: 'good' | 'low' | 'watch'; icon: string; items: CategoryResult[]; field: 'avg' | 'range'; suffix: string; note?: string }) {
  const color = ({ good: 'var(--band-good)', low: 'var(--band-low)', watch: 'var(--band-watch)' } as Record<string, string>)[tone]
  return (
    <div className="card">
      <div className="card-h"><h3 style={{ fontSize: 16 }}>{title}</h3><Icon name={icon} size={18} style={{ color }} /></div>
      <div className="card-b" style={{ padding: 0 }}>
        {items.map((c, i) => (
          <div key={c.id} className="row between" style={{ padding: '13px 22px', borderBottom: i < items.length - 1 ? '1px solid var(--divider)' : 'none' }}>
            <div className="row" style={{ gap: 10, minWidth: 0 }}><Icon name={c.icon} size={16} style={{ color: 'var(--fg-muted)' }} /><span style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--navy-900)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.title}</span></div>
            <span style={{ fontFamily: 'var(--font-display-bold)', fontWeight: 700, color, fontSize: 16 }}>{c[field].toFixed(1)}{suffix}</span>
          </div>
        ))}
        {note && <div className="muted" style={{ padding: '12px 22px', fontSize: 13 }}>{note}</div>}
      </div>
    </div>
  )
}

export function AdminDashboard() {
  const go = useGo()
  const [rid, setRid] = useState('r-2026s')
  const review = REVIEWS.find((r) => r.id === rid)!
  const enough = review.completed >= 5
  const rate = review.invited ? Math.round(review.completed / review.invited * 100) : 0
  const orgAvg = +(CATEGORY_RESULTS.reduce((s, c) => s + c.avg, 0) / CATEGORY_RESULTS.length).toFixed(1)
  const orgPrev = +(CATEGORY_RESULTS.reduce((s, c) => s + c.prev, 0) / CATEGORY_RESULTS.length).toFixed(1)
  const sorted = [...CATEGORY_RESULTS].sort((a, b) => b.avg - a.avg)
  const highest = sorted.slice(0, 3)
  const lowest = [...sorted].reverse().slice(0, 3)
  const ranges = [...CATEGORY_RESULTS].sort((a, b) => b.range - a.range).slice(0, 3)
  const bandKind = (avg: number) => ({ good: 'open', ok: 'invited', watch: 'pending', low: 'expired' } as Record<string, string>)[bandOf(avg)]

  return (
    <div className="appwrap">
      <div className="pagehead">
        <div>
          <div className="crumbs"><span>{ORG.name}</span><span className="sep">/</span><span>Dashboard</span></div>
          <h1 className="ttl">Wellbeing dashboard</h1>
          <p className="sub">A confidential, organisation-wide view of how your people are doing.</p>
        </div>
        <div className="spread">
          <Button variant="ghost" icon="download" onClick={() => go('admin/results')}>Export</Button>
          <Button variant="primary" icon="plus" onClick={() => go('admin/create')}>New review</Button>
        </div>
      </div>

      <div className="card pad" style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', marginBottom: 20 }}>
        <ReviewSelect value={rid} onChange={setRid} />
        <span style={{ width: 1, height: 28, background: 'var(--divider)' }} />
        <div className="row" style={{ gap: 8 }}><Badge kind={review.status} dot>{review.status[0].toUpperCase() + review.status.slice(1)}</Badge>
          {review.status === 'open' && <span className="muted" style={{ fontSize: 13.5 }}><Icon name="clock" size={14} style={{ verticalAlign: '-2px' }} /> {review.daysLeft} days left · closes {review.expiry}</span>}</div>
        <div style={{ marginLeft: 'auto' }} className="row">
          <Icon name="filter" size={16} style={{ color: 'var(--fg-muted)' }} />
          <select className="select sm" style={{ width: 'auto', padding: '8px 12px', fontSize: 13.5 }}><option>All people</option><option>Staff only</option><option>Volunteers only</option><option>Trustees only</option></select>
        </div>
      </div>

      <div className="kpi-strip" style={{ marginBottom: 20 }}>
        <Stat icon="users" label="Invited" value={review.invited} meta="Across staff, volunteers & trustees" />
        <Stat icon="checkCircle" label="Completed" value={review.completed} unit={`/ ${review.invited}`} meta={`${rate}% completion rate`} />
        <div className="stat">
          <div className="k"><Icon name="activity" size={15} />Overall average</div>
          <div className="v">{enough ? orgAvg : '—'}{enough && <small> / 10</small>}</div>
          <div className="meta">{enough ? <>vs Autumn 2025 <Delta value={+(orgAvg - orgPrev).toFixed(1)} /></> : 'Hidden until 5 responses'}</div>
        </div>
        <div className="stat" style={{ background: enough ? 'var(--band-good-100)' : 'var(--orange-100)', borderColor: enough ? '#b7e3d6' : '#f3d59a' }}>
          <div className="k" style={{ color: enough ? '#14624f' : 'var(--orange-700)' }}><Icon name={enough ? 'shieldCheck' : 'lock'} size={15} />Privacy threshold</div>
          <div className="v" style={{ fontSize: 22, color: enough ? '#14624f' : 'var(--orange-700)', marginTop: 12 }}>{enough ? 'Results unlocked' : 'Locked'}</div>
          <div className="meta" style={{ color: enough ? '#14624f' : 'var(--orange-700)' }}>{enough ? '5+ responses, anonymity protected' : `${5 - review.completed} more needed to show results`}</div>
        </div>
      </div>

      {!enough ? (
        <div className="card pad emptygrid" style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 28, alignItems: 'center', background: 'var(--navy-50)', borderColor: 'var(--navy-100)' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}><SpotPrivacy maxWidth={280} /></div>
          <div>
            <h2 style={{ fontSize: 22, margin: '0 0 8px' }}>Detailed results are hidden for now</h2>
            <p className="muted" style={{ fontSize: 15.5, maxWidth: 520, marginBottom: 16 }}>To protect anonymity, category results only appear once at least five people have submitted this review. So far {review.completed} {review.completed === 1 ? 'person has' : 'people have'} completed it, you can still track completion and send reminders.</p>
            <div className="spread"><Button variant="primary" icon="send" onClick={() => { toast('Reminders sent to people who have not finished'); go('admin/users') }}>Send reminders</Button></div>
          </div>
        </div>
      ) : (
        <>
          <div className="row between" style={{ margin: '6px 2px 14px' }}>
            <h2 style={{ fontSize: 20, margin: 0 }}>Category summaries</h2>
            <Button variant="quiet" size="sm" iconRight="arrow" onClick={() => go('admin/results')}>Full results &amp; reports</Button>
          </div>
          <div className="tbl-wrap" style={{ marginBottom: 24 }}>
            <table className="tbl">
              <thead><tr><th>Wellbeing area</th><th style={{ width: '30%' }}>Average score</th><th>Trend</th><th>Band</th><th style={{ textAlign: 'right' }}>Range</th></tr></thead>
              <tbody>
                {CATEGORY_RESULTS.map((c) => (
                  <tr key={c.id} style={{ cursor: 'pointer' }} onClick={() => go('admin/results')}>
                    <td><div className="row" style={{ gap: 10 }}><Icon name={c.icon} size={18} style={{ color: 'var(--navy)' }} /><span className="who">{c.title}</span></div></td>
                    <td><ScoreBar score={c.avg} /></td>
                    <td><Delta value={c.delta} /></td>
                    <td><Badge kind={bandKind(c.avg)} dot>{BAND_LABEL[bandOf(c.avg)]}</Badge></td>
                    <td style={{ textAlign: 'right' }} className="muted">{c.range.toFixed(1)} pts</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
            <HighlightCard title="Highest scores" tone="good" icon="trending" items={highest} field="avg" suffix="" />
            <HighlightCard title="Lowest scores" tone="low" icon="trendingDown" items={lowest} field="avg" suffix="" />
            <HighlightCard title="Biggest ranges" tone="watch" icon="arrowsH" items={ranges} field="range" suffix=" pts" note="Where views differ most" />
          </div>
        </>
      )}
    </div>
  )
}

export function AdminReviews() {
  const go = useGo()
  const [manage, setManage] = useState<ReviewD | null>(null)
  const close = () => setManage(null)
  return (
    <div className="appwrap">
      <div className="pagehead">
        <div>
          <div className="crumbs"><span>{ORG.name}</span><span className="sep">/</span><span>Reviews</span></div>
          <h1 className="ttl">Reviews</h1>
          <p className="sub">Create, open and close wellbeing reviews for your organisation.</p>
        </div>
        <Button variant="primary" icon="plus" onClick={() => go('admin/create')}>New review</Button>
      </div>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>Review</th><th>Status</th><th>Dates</th><th style={{ width: '20%' }}>Completion</th><th></th></tr></thead>
          <tbody>
            {REVIEWS.map((r) => {
              const rate = r.invited ? Math.round(r.completed / r.invited * 100) : 0
              return (
                <tr key={r.id}>
                  <td><div className="who">{r.name}</div><div className="sub">{r.sets} question sets included</div></td>
                  <td><Badge kind={r.status} dot>{r.status[0].toUpperCase() + r.status.slice(1)}</Badge></td>
                  <td className="muted" style={{ fontSize: 13.5 }}>{r.start !== '—' ? <>Opened {r.start}<br /></> : null}{r.status === 'open' ? `Closes ${r.expiry}` : r.status === 'draft' ? `Planned close ${r.expiry}` : `Closed ${r.expiry}`}</td>
                  <td>{r.invited ? <><Progress value={r.completed} total={r.invited} kind="good" thin /><div className="sub" style={{ marginTop: 6 }}>{r.completed} of {r.invited} · {rate}%</div></> : <span className="subtle">Not opened</span>}</td>
                  <td><div className="rowactions">
                    {r.status === 'draft' ? <Button variant="subtle" size="sm" onClick={() => go('admin/create')}>Edit</Button> : <Button variant="subtle" size="sm" onClick={() => go('admin/results')}>View results</Button>}
                    <Button variant="quiet" size="sm" title="Manage" onClick={() => setManage(r)}><Icon name="dots" size={16} /></Button>
                  </div></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <Modal open={!!manage} onClose={close} icon="clipboard" title={manage ? manage.name : ''} footer={<Button variant="quiet" onClick={close}>Close</Button>}>
        {manage && <>
          <p style={{ marginTop: 0 }}>This review is <strong>{manage.status}</strong>. Choose what you would like to do.</p>
          <div className="stack" style={{ gap: 10, marginTop: 6 }}>
            {manage.status === 'draft' && <Button variant="primary" icon="play" block onClick={() => { toast('Review opened, invitations can now be sent'); close() }}>Open review now</Button>}
            {manage.status === 'open' && <Button variant="ghost" icon="clock" block onClick={() => { toast('Closing date extended by 7 days'); close() }}>Extend closing date</Button>}
            {manage.status === 'open' && <Button variant="danger" icon="lock" block onClick={() => { toast('Review closed early'); close() }}>Close review early</Button>}
            {(manage.status === 'closed' || manage.status === 'expired') && <Button variant="ghost" icon="download" block onClick={() => { go('admin/results'); close() }}>View results &amp; export</Button>}
            <Button variant="subtle" icon="layers" block onClick={() => { toast('Review duplicated as a new draft'); close() }}>Duplicate as new draft</Button>
          </div>
        </>}
      </Modal>
    </div>
  )
}

export function AdminCreate() {
  const go = useGo()
  const [status, setStatus] = useState('open')
  return (
    <div className="appwrap">
      <div className="crumbs"><a href="#" onClick={(e) => { e.preventDefault(); go('admin/reviews') }}>Reviews</a><span className="sep">/</span><span>New review</span></div>
      <h1 className="ttl" style={{ marginBottom: 24 }}>Create a review</h1>
      <div className="splitcols" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 28, alignItems: 'start' }}>
        <div className="card pad">
          <Field label="Review name" help="People will see this name when they are invited."><input className="input" defaultValue="Spring 2026 wellbeing review" /></Field>
          <div className="formgrid">
            <Field label="Start date" optional help="Leave blank to open immediately."><input className="input" type="date" /></Field>
            <Field label="Closing date" help="Responses lock after this date."><input className="input" type="date" defaultValue="2026-06-06" /></Field>
          </div>
          <Field label="Status">
            <div className="tag-set">
              {['draft', 'open', 'closed'].map((s) => (
                <button key={s} className={'pill' + (status === s ? ' on' : '')} onClick={() => setStatus(s)}><Icon name={s === 'draft' ? 'edit' : s === 'open' ? 'play' : 'lock'} size={14} />{s[0].toUpperCase() + s.slice(1)}</button>
              ))}
            </div>
          </Field>
          <hr className="divline" style={{ margin: '8px 0 18px' }} />
          <Notice kind="info" icon="layers" title="All active question sets are included automatically">This review will include all eight active wellbeing areas. To change which sets are active, ask your DSC administrator.</Notice>
          <div className="row" style={{ marginTop: 24, gap: 10 }}>
            <Button variant="primary" icon="check" onClick={() => { toast('Review created'); go('admin/reviews') }}>Create review</Button>
            <Button variant="quiet" onClick={() => go('admin/reviews')}>Cancel</Button>
          </div>
        </div>
        <aside className="card pad">
          <h3 style={{ fontSize: 16, margin: '0 0 14px' }}>Included question sets</h3>
          <div className="stack" style={{ gap: 0 }}>
            {QUESTION_SETS.map((q, i) => (
              <div key={q.id} className="row" style={{ gap: 10, padding: '9px 0', borderBottom: i < QUESTION_SETS.length - 1 ? '1px solid var(--divider)' : 'none' }}>
                <Icon name="check" size={16} style={{ color: 'var(--band-good)' }} />
                <span style={{ fontSize: 14, color: 'var(--navy-900)' }}>{q.title}</span>
                <span className="subtle" style={{ marginLeft: 'auto', fontSize: 12.5 }}>~{q.mins} min</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}

export function AdminUsers() {
  const [adding, setAdding] = useState(false)
  const [bulk, setBulk] = useState(false)
  const [preview, setPreview] = useState(false)
  const [email, setEmail] = useState('')
  const [err, setErr] = useState('')
  const counts = { invited: ORG.people }
  const send = () => {
    if (!bulk) {
      if (!email.includes('@')) { setErr('Enter a valid email address.'); return }
      if (USERS.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) { setErr('That person has already been invited.'); return }
    }
    setErr(''); setAdding(false); setEmail('')
    toast(bulk ? 'Invitations sent' : 'Invitation sent')
  }
  return (
    <div className="appwrap">
      <div className="pagehead">
        <div>
          <div className="crumbs"><span>{ORG.name}</span><span className="sep">/</span><span>People</span></div>
          <h1 className="ttl">People &amp; invitations</h1>
          <p className="sub">Invite staff, volunteers and trustees, and track who has taken part.</p>
        </div>
        <Button variant="primary" icon="userPlus" onClick={() => setAdding(!adding)}>Invite people</Button>
      </div>
      <div className="kpi-strip" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginBottom: 20 }}>
        <Stat icon="users" label="Invited" value={counts.invited} meta="Staff, volunteers & trustees" />
        <Stat icon="user" label="Active accounts" value={USERS.filter((u) => u.invite === 'active').length + 13} unit={`/ ${counts.invited}`} meta="Accepted their invitation" />
        <Stat icon="checkCircle" label="Completed current review" value={23} unit={`/ ${counts.invited}`} meta="82% completion rate" />
      </div>
      {adding && (
        <div className="card pad" style={{ marginBottom: 20, borderColor: 'var(--navy-300)' }}>
          <div className="row between" style={{ marginBottom: 16 }}>
            <h3 style={{ margin: 0, fontSize: 17 }}>Invite people</h3>
            <div className="row" style={{ gap: 6 }}>
              <button className={'pill' + (!bulk ? ' on' : '')} onClick={() => { setBulk(false); setErr('') }}><Icon name="user" size={14} />One person</button>
              <button className={'pill' + (bulk ? ' on' : '')} onClick={() => { setBulk(true); setErr('') }}><Icon name="users" size={14} />Bulk</button>
              <button className="btn quiet sm" onClick={() => { setAdding(false); setErr('') }}><Icon name="x" size={16} /></button>
            </div>
          </div>
          {err && <Notice kind="warn" icon="alert">{err}</Notice>}
          {!bulk ? (
            <div className="formgrid" style={{ marginTop: err ? 12 : 0 }}>
              <Field label="Full name"><input className="input" placeholder="Jordan Blake" /></Field>
              <Field label="Email address" error={err && !email.includes('@') ? ' ' : null}><input className={'input' + (err ? ' err' : '')} type="email" value={email} onChange={(e) => { setEmail(e.target.value); setErr('') }} placeholder="jordan@yourcharity.org.uk" /></Field>
              <Field label="Person type"><select className="select"><option>Staff</option><option>Volunteer</option><option>Trustee</option></select></Field>
              <Field label="Access level"><select className="select"><option>Standard user</option><option>Organisation admin</option></select></Field>
            </div>
          ) : (
            <Field label="Paste email addresses" help="One per line, or comma-separated. Everyone is added as a standard user."><textarea className="textarea" placeholder={'tom.selby@yourcharity.org.uk\npriya.nair@yourcharity.org.uk\n…'}></textarea></Field>
          )}
          <div className="row between" style={{ marginTop: 8 }}>
            <Button variant="quiet" size="sm" icon="mail" onClick={() => setPreview(true)}>Preview invitation email</Button>
            <Button variant="primary" icon="send" onClick={send}>{bulk ? 'Send invitations' : 'Send invitation'}</Button>
          </div>
        </div>
      )}
      <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>Name</th><th>Type</th><th>Access</th><th>Invite</th><th>Current review</th><th>Last active</th><th></th></tr></thead>
          <tbody>
            {USERS.map((u, i) => (
              <tr key={i}>
                <td><div className="row" style={{ gap: 11 }}><Avatar name={u.name} tone={u.role === 'admin' ? '' : 'sky'} /><div><div className="who">{u.name}</div><div className="sub">{u.title}</div></div></div></td>
                <td className="muted" style={{ fontSize: 13.5 }}>{u.type}</td>
                <td><Badge kind={u.role}>{u.role === 'admin' ? 'Admin' : 'User'}</Badge></td>
                <td><Badge kind={u.invite} dot>{u.invite === 'active' ? 'Accepted' : 'Invited'}</Badge></td>
                <td><Badge kind={u.done}>{({ done: 'Completed', pending: 'In progress', notstarted: 'Not started' } as Record<string, string>)[u.done]}</Badge></td>
                <td className="subtle" style={{ fontSize: 13 }}>{u.last}</td>
                <td><div className="rowactions">
                  {u.invite === 'invited' && <Button variant="subtle" size="sm" icon="refresh" onClick={() => toast(`Invitation resent to ${u.name.split(' ')[0]}`)}>Resend</Button>}
                  <Button variant="quiet" size="sm" title="More"><Icon name="dots" size={16} /></Button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted" style={{ fontSize: 13, marginTop: 14, display: 'flex', gap: 8, alignItems: 'center' }}>
        <Icon name="eyeOff" size={15} /> Showing 12 of {ORG.people} people. You can see who has <strong style={{ color: 'var(--fg-muted)' }}>completed</strong> a review, but never how anyone answered.
      </p>
      <Modal open={preview} onClose={() => setPreview(false)} icon="mail" title="Invitation email preview"
        footer={<><Button variant="quiet" onClick={() => setPreview(false)}>Close</Button><Button variant="primary" icon="send" onClick={() => setPreview(false)}>Looks good</Button></>}>
        <div style={{ border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden' }}>
          <div style={{ background: 'var(--navy)', padding: '14px 16px', color: '#fff', fontWeight: 700, fontSize: 14 }}>The Wellbeing App</div>
          <div style={{ padding: 18, fontSize: 13.5, lineHeight: 1.6, color: 'var(--fg)' }}>
            <p style={{ marginTop: 0 }}>Hello,</p>
            <p><strong>Amara Okonkwo</strong> at <strong>Riverside Mind</strong> has invited you to take part in a confidential wellbeing review.</p>
            <p>It takes about 25 minutes, your answers are completely private, and you can stop and continue any time.</p>
            <p style={{ textAlign: 'center', margin: '18px 0' }}><span className="btn primary sm" style={{ display: 'inline-flex' }}>Accept your invitation →</span></p>
            <p className="subtle" style={{ fontSize: 12 }}>If the button does not work, copy this link into your browser. This invitation is just for you, please do not forward it.</p>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export function AdminSettings() {
  const go = useGo()
  const [tab, setTab] = useState('org')
  const [del, setDel] = useState(false)
  const admins = USERS.filter((u) => u.role === 'admin')
  return (
    <div className="appwrap">
      <div className="crumbs"><span>{ORG.name}</span><span className="sep">/</span><span>Settings</span></div>
      <h1 className="ttl" style={{ marginBottom: 20 }}>Settings</h1>
      <div className="tabs">
        {[['org', 'Organisation'], ['admins', 'Admins'], ['data', 'Data & privacy']].map(([id, l]) => <button key={id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>{l}</button>)}
      </div>
      {tab === 'org' && (
        <div className="card pad" style={{ maxWidth: 640 }}>
          <Field label="Organisation name"><input className="input" defaultValue={ORG.name} /></Field>
          <div className="formgrid">
            <Field label="Charity number"><input className="input" defaultValue={ORG.charityNo} /></Field>
            <Field label="Region"><select className="select"><option>England &amp; Wales</option><option>Scotland</option><option>Northern Ireland</option></select></Field>
          </div>
          <Field label="About your organisation" optional><textarea className="textarea" defaultValue={ORG.about}></textarea></Field>
          <Button variant="primary" icon="save" onClick={() => toast('Organisation details saved')}>Save changes</Button>
        </div>
      )}
      {tab === 'admins' && (
        <div style={{ maxWidth: 720 }}>
          <Notice kind="info" icon="users" title="Admins manage reviews, invitations and results">Like everyone else, admins can never see individual answers, only aggregated results.</Notice>
          <div className="tbl-wrap" style={{ marginTop: 16 }}>
            <table className="tbl">
              <thead><tr><th>Name</th><th>Role</th><th>Email</th><th></th></tr></thead>
              <tbody>
                {admins.map((a, i) => (
                  <tr key={i}>
                    <td><div className="row" style={{ gap: 11 }}><Avatar name={a.name} /><span className="who">{a.name}</span></div></td>
                    <td className="muted">{a.title}</td>
                    <td className="muted" style={{ fontSize: 13.5 }}>{a.email}</td>
                    <td><div className="rowactions"><Button variant="quiet" size="sm" onClick={() => toast('Admin access removed')}>Remove admin</Button></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ marginTop: 14 }}><Button variant="ghost" icon="userPlus" onClick={() => go('admin/users')}>Make someone an admin</Button></div>
        </div>
      )}
      {tab === 'data' && (
        <div style={{ maxWidth: 680, display: 'grid', gap: 16 }}>
          <Notice kind="privacy" title="Your data, your control">Responses are stored securely in the UK and handled in line with UK GDPR. We only process the minimum data needed to run your reviews, and we never sell it.</Notice>
          <div className="card pad">
            <h3 style={{ fontSize: 16, margin: '0 0 6px' }}>Export organisation data</h3>
            <p className="muted" style={{ fontSize: 14, margin: '0 0 14px' }}>Download all of your aggregated results and review history. Individual responses are never included.</p>
            <Button variant="ghost" icon="download" onClick={() => toast('Preparing your export, we will email a secure link')}>Export all data</Button>
          </div>
          <div className="card pad" style={{ borderColor: 'var(--band-low-100)' }}>
            <h3 style={{ fontSize: 16, margin: '0 0 6px' }}>Delete organisation</h3>
            <p className="muted" style={{ fontSize: 14, margin: '0 0 14px' }}>Permanently remove Riverside Mind and all its reviews and data. This cannot be undone.</p>
            <Button variant="danger" icon="trash" onClick={() => setDel(true)}>Delete organisation</Button>
          </div>
        </div>
      )}
      <Modal open={del} onClose={() => setDel(false)} icon="trash" tone="danger" title="Delete Riverside Mind?"
        footer={<><Button variant="quiet" onClick={() => setDel(false)}>Cancel</Button><Button variant="danger" icon="trash" onClick={() => { setDel(false); toast('Deletion requested, confirm via the email we sent', 'info') }}>Delete everything</Button></>}>
        <p style={{ marginTop: 0 }}>This permanently removes the organisation, all reviews, all responses and all reports. <strong>This cannot be undone.</strong></p>
        <p style={{ marginBottom: 0 }}>For safety, we will email the account owner to confirm before anything is deleted.</p>
      </Modal>
    </div>
  )
}
