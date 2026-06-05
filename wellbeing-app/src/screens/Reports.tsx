import { useState } from 'react'
import { Icon, Button, Badge, Notice, Stat, ScoreBar, Progress, Delta, Modal, bandOf, BAND_COLOR, BAND_LABEL } from '../ui'
import { SpotPrivacy } from '../art'
import { toast } from '../toast'
import { useGo } from '../nav'
import { ReviewSelect } from './Admin'
import { ORG, REVIEWS, CATEGORY_RESULTS, LOW_STATEMENTS, COMMENTS, ACTIONS, BENCHMARK_LABEL } from '../data'
import { buildAggregateCsv, downloadCsv } from '../lib/report'

export function Reports() {
  const go = useGo()
  const [rid, setRid] = useState('r-2026s')
  const [exp, setExp] = useState(false)
  const review = REVIEWS.find((r) => r.id === rid)!
  const enough = review.completed >= 5
  const rate = review.invited ? Math.round(review.completed / review.invited * 100) : 0
  const orgAvg = +(CATEGORY_RESULTS.reduce((s, c) => s + c.avg, 0) / CATEGORY_RESULTS.length).toFixed(1)
  const orgPrev = +(CATEGORY_RESULTS.reduce((s, c) => s + c.prev, 0) / CATEGORY_RESULTS.length).toFixed(1)
  const allHigh = Math.max(...CATEGORY_RESULTS.map((c) => c.high))
  const allLow = Math.min(...CATEGORY_RESULTS.map((c) => c.low))
  const focus = [...CATEGORY_RESULTS].sort((a, b) => a.avg - b.avg).slice(0, 2)
  const bandKind = (avg: number) => ({ good: 'open', ok: 'invited', watch: 'pending', low: 'expired' } as Record<string, string>)[bandOf(avg)]

  const exportCsv = () => { setExp(false); downloadCsv(`wellbeing-${review.id}-aggregate.csv`, buildAggregateCsv(review)); toast('Aggregate CSV downloaded') }

  return (
    <div className="appwrap">
      <div className="pagehead">
        <div>
          <div className="crumbs"><span>{ORG.name}</span><span className="sep">/</span><span>Results &amp; reports</span></div>
          <h1 className="ttl">Results &amp; reports</h1>
          <p className="sub">Aggregated, anonymous results across your whole organisation.</p>
        </div>
        <Button variant="primary" icon="download" disabled={!enough} onClick={() => setExp(true)}>Export</Button>
      </div>
      <div className="card pad" style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', marginBottom: 20 }}>
        <ReviewSelect value={rid} onChange={setRid} />
        <span style={{ width: 1, height: 28, background: 'var(--divider)' }} />
        <span className="muted" style={{ fontSize: 13.5 }}><Icon name="calendar" size={14} style={{ verticalAlign: '-2px' }} /> {review.start !== '—' ? `${review.start} – ${review.expiry}` : `Planned close ${review.expiry}`}</span>
        <div style={{ marginLeft: 'auto' }} className="row">
          <Icon name="filter" size={16} style={{ color: 'var(--fg-muted)' }} />
          <select className="select sm" style={{ width: 'auto', padding: '8px 12px', fontSize: 13.5 }}><option>Compared with Autumn 2025</option><option>Compared with sector benchmark</option><option>No comparison</option></select>
        </div>
      </div>

      {!enough ? (
        <div className="card pad" style={{ textAlign: 'center', padding: 'clamp(28px,4vw,44px)', background: 'var(--navy-50)', borderColor: 'var(--navy-100)' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}><SpotPrivacy maxWidth={300} /></div>
          <h2 style={{ fontSize: 24, margin: '0 0 8px' }}>Results are locked to protect anonymity</h2>
          <p className="lead" style={{ fontSize: 16, maxWidth: 520, margin: '0 auto 20px' }}>Detailed results appear once at least <strong>five people</strong> have submitted this review. So far <strong>{review.completed}</strong> of {review.invited} {review.completed === 1 ? 'person has' : 'people have'} completed it.</p>
          <div style={{ maxWidth: 360, margin: '0 auto 8px' }}><Progress value={review.completed} total={5} kind="watch" /></div>
          <p className="muted" style={{ fontSize: 14 }}>{Math.max(0, 5 - review.completed)} more {5 - review.completed === 1 ? 'response' : 'responses'} needed to unlock results.</p>
          <div className="spread" style={{ justifyContent: 'center', marginTop: 18 }}><Button variant="primary" icon="send" onClick={() => { toast('Reminders sent'); go('admin/users') }}>Send reminders</Button></div>
        </div>
      ) : (
        <>
          <div className="kpi-strip" style={{ marginBottom: 22 }}>
            <div className="stat">
              <div className="k"><Icon name="activity" size={15} />Overall average</div>
              <div className="v">{orgAvg}<small> / 10</small></div>
              <div className="meta">vs Autumn 2025 <Delta value={+(orgAvg - orgPrev).toFixed(1)} /></div>
            </div>
            <Stat icon="trending" label="Highest area" value={allHigh.toFixed(1)} unit="/ 10" meta="Best-scoring area average" />
            <Stat icon="trendingDown" label="Lowest area" value={allLow.toFixed(1)} unit="/ 10" meta="Lowest-scoring area average" />
            <Stat icon="checkCircle" label="Completion" value={rate} unit="%" meta={`${review.completed} of ${review.invited} took part`} />
          </div>
          <Notice kind="privacy" title="These results are anonymous">Every figure is an average across {review.completed} people. Individual answers are never shown, and we never display a group small enough to identify someone.</Notice>

          <h2 style={{ fontSize: 20, margin: '24px 2px 14px' }}>By wellbeing area</h2>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Wellbeing area</th><th style={{ width: '26%' }}>Average</th><th>Trend</th><th>vs benchmark</th><th style={{ textAlign: 'right' }}>Range</th><th>Band</th></tr></thead>
              <tbody>
                {CATEGORY_RESULTS.map((c) => {
                  const vb = +(c.avg - c.bench).toFixed(1)
                  return (
                    <tr key={c.id}>
                      <td><div className="row" style={{ gap: 10 }}><Icon name={c.icon} size={18} style={{ color: 'var(--navy)' }} /><span className="who">{c.title}</span></div></td>
                      <td><ScoreBar score={c.avg} /></td>
                      <td><Delta value={c.delta} /></td>
                      <td><span style={{ fontSize: 13, fontWeight: 600, color: vb >= 0 ? '#16715c' : 'var(--band-low)' }}>{vb >= 0 ? '+' : ''}{vb.toFixed(1)}</span></td>
                      <td style={{ textAlign: 'right', fontWeight: 600, color: c.range >= 4 ? 'var(--band-watch)' : 'var(--fg-muted)' }}>{c.range.toFixed(1)}</td>
                      <td><Badge kind={bandKind(c.avg)} dot>{BAND_LABEL[bandOf(c.avg)]}</Badge></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <div className="row wrap" style={{ gap: 16, marginTop: 14 }}>
            <div className="row wrap" style={{ gap: 14 }}>
              {Object.keys(BAND_LABEL).map((b) => (
                <span key={b} className="row" style={{ gap: 7, fontSize: 13, color: 'var(--fg-muted)' }}><span style={{ width: 12, height: 12, borderRadius: 3, background: BAND_COLOR[b] }} />{BAND_LABEL[b]}</span>
              ))}
            </div>
            <span className="muted" style={{ marginLeft: 'auto', fontSize: 12.5 }}>Benchmark: {BENCHMARK_LABEL}</span>
          </div>

          <h2 style={{ fontSize: 20, margin: '30px 2px 14px' }}>Where to focus</h2>
          <div className="splitcols" style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 20, alignItems: 'start' }}>
            <div className="card">
              <div className="card-h"><h3 style={{ fontSize: 16 }}>Lowest-scoring statements</h3><span className="subtle" style={{ fontSize: 12 }}>aggregate only</span></div>
              <div className="card-b" style={{ padding: 0 }}>
                {LOW_STATEMENTS.map((s, i) => (
                  <div key={i} className="row between" style={{ padding: '13px 22px', gap: 14, borderBottom: i < LOW_STATEMENTS.length - 1 ? '1px solid var(--divider)' : 'none' }}>
                    <div style={{ minWidth: 0 }}><div style={{ fontSize: 14, color: 'var(--navy-900)' }}>“{s.text}”</div><div className="subtle" style={{ fontSize: 12, marginTop: 2 }}>{s.set}</div></div>
                    <span style={{ fontFamily: 'var(--font-display-bold)', fontWeight: 700, fontSize: 16, color: BAND_COLOR[bandOf(s.score)] }}>{s.score.toFixed(1)}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="stack" style={{ gap: 14 }}>
              {focus.map((c) => (
                <div key={c.id} className="card pad" style={{ background: 'var(--navy-50)', borderColor: 'var(--navy-100)' }}>
                  <div className="row" style={{ gap: 9, marginBottom: 6 }}><Icon name={c.icon} size={17} style={{ color: 'var(--navy)' }} /><strong style={{ color: 'var(--navy-900)', fontSize: 14.5 }}>{c.title}</strong><Badge kind="pending">{c.avg.toFixed(1)}</Badge></div>
                  <p className="muted" style={{ fontSize: 13.5, margin: 0 }}>{ACTIONS[c.id] || 'Discuss these results with the team and agree one small change to try before the next review.'}</p>
                </div>
              ))}
              <p className="subtle" style={{ fontSize: 12.5, margin: 0 }}>Suggested next steps are guidance only, you know your people best.</p>
            </div>
          </div>

          <h2 style={{ fontSize: 20, margin: '30px 2px 14px' }}>Anonymous comments</h2>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))' }}>
            {COMMENTS.map((c, i) => (
              <div key={i} className="card pad">
                <div className="row between" style={{ marginBottom: 8 }}><Badge kind="closed">{c.set}</Badge><span className="subtle row" style={{ fontSize: 11.5, gap: 5 }}><Icon name="eyeOff" size={13} />Anonymous</span></div>
                <p style={{ fontSize: 14.5, color: 'var(--fg)', margin: 0, lineHeight: 1.55 }}>“{c.text}”</p>
              </div>
            ))}
          </div>
          <p className="muted" style={{ fontSize: 13, marginTop: 14 }}>Comments are submitted anonymously and shown only once a set passes the five-response threshold. Showing 4 of 14, the full set is included in the PDF report.</p>
        </>
      )}

      <Modal open={exp} onClose={() => setExp(false)} icon="download" title="Export results" footer={<Button variant="quiet" onClick={() => setExp(false)}>Close</Button>}>
        <Notice kind="privacy" title="Aggregate data only">Exports contain combined, anonymous results, never individual responses or anything that could identify a person.</Notice>
        <p style={{ margin: '16px 0 8px', fontWeight: 600, color: 'var(--navy-900)' }}>Choose a format</p>
        <div className="stack" style={{ gap: 10 }}>
          <Button variant="ghost" icon="file" block onClick={exportCsv}>CSV, raw aggregated scores</Button>
          <Button variant="ghost" icon="file" block onClick={() => { setExp(false); toast('XLSX export started, we will email a secure link') }}>XLSX, formatted workbook</Button>
          <Button variant="primary" icon="download" block onClick={() => { setExp(false); toast('PDF report started, we will email a secure link') }}>PDF, board-ready report</Button>
        </div>
      </Modal>
    </div>
  )
}
