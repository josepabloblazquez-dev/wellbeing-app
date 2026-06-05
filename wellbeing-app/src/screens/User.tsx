import { useState } from 'react'
import { Icon, Button, Badge, Field, Notice, Progress, bandOf, BAND_COLOR } from '../ui'
import { toast } from '../toast'
import { useGo } from '../nav'
import { ORG, QUESTION_SETS, STATEMENTS } from '../data'

export function UserDashboard() {
  const go = useGo()
  const done = 3, total = QUESTION_SETS.length
  const pct = Math.round(done / total * 100)
  return (
    <div className="appwrap">
      <div className="crumbs"><span>{ORG.name}</span><span className="sep">/</span><span>My wellbeing review</span></div>
      <h1 className="ttl" style={{ marginBottom: 4 }}>Hello, Tom</h1>
      <p className="sub" style={{ marginBottom: 24 }}>You have been invited to take part in a confidential wellbeing review at {ORG.name}.</p>
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 22, alignItems: 'start' }}>
        <div className="card" style={{ overflow: 'hidden' }}>
          <div style={{ background: 'var(--navy)', color: '#fff', padding: '22px 24px' }}>
            <div className="row between">
              <div>
                <div style={{ fontSize: 12.5, textTransform: 'uppercase', letterSpacing: '.08em', opacity: .8, fontWeight: 700 }}>Active review</div>
                <h2 style={{ color: '#fff', margin: '6px 0 0', fontSize: 22 }}>Spring 2026 wellbeing review</h2>
              </div>
              <Badge kind="open" dot>Open</Badge>
            </div>
            <div className="row" style={{ gap: 18, marginTop: 14, fontSize: 13.5, color: 'rgba(255,255,255,.85)' }}>
              <span><Icon name="calendar" size={14} style={{ verticalAlign: '-2px' }} /> Closes 6 Jun 2026</span>
              <span><Icon name="clock" size={14} style={{ verticalAlign: '-2px' }} /> ~25 min in total</span>
            </div>
          </div>
          <div className="card-b">
            <div className="row between" style={{ marginBottom: 8 }}>
              <span style={{ fontWeight: 600, color: 'var(--navy-900)' }}>Your progress</span>
              <span className="muted" style={{ fontSize: 14 }}>{done} of {total} sets complete · {pct}%</span>
            </div>
            <Progress value={done} total={total} kind="good" />
            <div className="row" style={{ marginTop: 20, gap: 12 }}>
              <Button variant="primary" size="lg" iconRight="arrow" onClick={() => go('user/sets')}>Continue review</Button>
              <Button variant="ghost" size="lg" onClick={() => go('user/sets')}>View all sets</Button>
            </div>
          </div>
        </div>
        <aside className="stack" style={{ gap: 16 }}>
          <Notice kind="privacy" title="Your answers are private">No one at {ORG.name} can see how you personally answered, not your manager, not an admin. Only combined, anonymous results are ever shown.</Notice>
          <div className="card pad">
            <h3 style={{ fontSize: 15, margin: '0 0 12px' }}>What your admin can and cannot see</h3>
            <div className="stack" style={{ gap: 9 }}>
              <div className="row" style={{ gap: 9, fontSize: 14 }}><Icon name="check" size={17} style={{ color: 'var(--band-good)' }} /><span>That you have <strong style={{ color: 'var(--navy-900)' }}>completed</strong> the review</span></div>
              <div className="row" style={{ gap: 9, fontSize: 14 }}><Icon name="eyeOff" size={17} style={{ color: 'var(--band-low)' }} /><span><strong style={{ color: 'var(--navy-900)' }}>Not</strong> how you answered any question</span></div>
              <div className="row" style={{ gap: 9, fontSize: 14 }}><Icon name="eyeOff" size={17} style={{ color: 'var(--band-low)' }} /><span><strong style={{ color: 'var(--navy-900)' }}>Not</strong> your comments, until combined anonymously</span></div>
            </div>
          </div>
          <div className="card pad">
            <h3 style={{ fontSize: 16, margin: '0 0 10px' }}>Good to know</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 11 }}>
              {[['save', 'Your progress saves automatically, stop and continue any time.'], ['lock', 'Answers lock only when you make your final submission.'], ['msg', 'You can add an optional comment for each area.']].map(([ic, t], i) => (
                <li key={i} className="row" style={{ gap: 10, alignItems: 'flex-start', fontSize: 14, color: 'var(--fg-muted)' }}><Icon name={ic} size={17} style={{ color: 'var(--navy)', marginTop: 1 }} />{t}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}

export function UserSets() {
  const go = useGo()
  const statusFor = (i: number) => i < 3 ? 'done' : i === 3 ? 'pending' : 'notstarted'
  const progressFor = (i: number) => i < 3 ? 1 : i === 3 ? 0.4 : 0
  return (
    <div className="appwrap">
      <div className="crumbs"><a href="#" onClick={(e) => { e.preventDefault(); go('user/dashboard') }}>My review</a><span className="sep">/</span><span>Question sets</span></div>
      <div className="pagehead">
        <div><h1 className="ttl">Wellbeing areas</h1><p className="sub">Eight short areas. Complete them in any order, your progress saves as you go.</p></div>
        <Button variant="primary" iconRight="arrow" onClick={() => go('user/answer')}>Continue where I left off</Button>
      </div>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))' }}>
        {QUESTION_SETS.map((q, i) => {
          const st = statusFor(i), pg = progressFor(i)
          return (
            <div key={q.id} className="card hover pad" onClick={() => st === 'done' ? go('user/submit') : go('user/answer')}>
              <div className="row between" style={{ marginBottom: 12 }}>
                <div className="avatar" style={{ width: 42, height: 42, borderRadius: 12, background: st === 'done' ? 'var(--band-good-100)' : 'var(--navy-100)', color: st === 'done' ? '#16715c' : 'var(--navy)' }}><Icon name={st === 'done' ? 'check' : q.icon} size={20} /></div>
                <Badge kind={st}>{({ done: 'Completed', pending: 'In progress', notstarted: 'Not started' } as Record<string, string>)[st]}</Badge>
              </div>
              <h3 style={{ fontSize: 17, margin: '0 0 6px' }}>{q.n}. {q.title}</h3>
              <p className="muted" style={{ fontSize: 14, margin: '0 0 14px', minHeight: 42 }}>{q.desc}</p>
              <Progress value={pg * 100} kind={st === 'done' ? 'good' : ''} thin />
              <div className="row between" style={{ marginTop: 10 }}>
                <span className="subtle" style={{ fontSize: 12.5 }}><Icon name="clock" size={13} style={{ verticalAlign: '-2px' }} /> ~{q.mins} min · {STATEMENTS[q.id].length} statements</span>
                <span style={{ color: 'var(--navy)', fontWeight: 600, fontSize: 13.5 }}>{st === 'done' ? 'Review' : st === 'pending' ? 'Continue' : 'Start'} →</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function UserAnswer() {
  const go = useGo()
  const setId = 'workload'
  const qs = QUESTION_SETS.find((q) => q.id === setId)!
  const statements = STATEMENTS[setId]
  const [idx, setIdx] = useState(1)
  const [vals, setVals] = useState<number[]>(() => statements.map(() => 5))
  const v = vals[idx]
  const setV = (nv: number) => setVals(vals.map((x, i) => i === idx ? Math.max(0, Math.min(10, nv)) : x))
  const isLast = idx === statements.length - 1
  return (
    <div className="appmain">
      <div className="appwrap" style={{ maxWidth: 760 }}>
        <div className="crumbs"><a href="#" onClick={(e) => { e.preventDefault(); go('user/sets') }}>Question sets</a><span className="sep">/</span><span>{qs.title}</span></div>
        <div className="row between" style={{ marginBottom: 8 }}>
          <h1 className="ttl" style={{ fontSize: 24 }}>{qs.n}. {qs.title}</h1>
          <span className="muted" style={{ fontWeight: 600, fontSize: 14 }}>Statement {idx + 1} of {statements.length}</span>
        </div>
        <Progress value={idx + 1} total={statements.length} kind="ok" thin />
        <div className="subtle" style={{ fontSize: 12.5, marginTop: 7, display: 'flex', alignItems: 'center', gap: 6 }}><Icon name="check" size={13} style={{ color: 'var(--band-good)' }} /> Saved automatically as you go</div>
        <div className="card pad" style={{ padding: 'clamp(24px,4vw,40px)', marginTop: 22, textAlign: 'center' }}>
          <div className="eyebrow" style={{ marginBottom: 18 }}>How much do you agree?</div>
          <p style={{ fontSize: 'clamp(20px,3vw,26px)', fontWeight: 700, color: 'var(--navy-900)', lineHeight: 1.3, maxWidth: 560, margin: '0 auto 32px', fontFamily: 'var(--font-display-bold)', textWrap: 'balance' }}>“{statements[idx]}”</p>
          <div className="row" style={{ justifyContent: 'center', gap: 24, marginBottom: 20 }}>
            <button className="btn ghost" style={{ width: 52, height: 52, borderRadius: '50%', padding: 0 }} onClick={() => setV(v - 1)} aria-label="Decrease"><Icon name="minus" size={22} /></button>
            <div style={{ minWidth: 120 }}>
              <div style={{ fontFamily: 'var(--font-display-black)', fontWeight: 900, fontSize: 64, lineHeight: 1, color: BAND_COLOR[bandOf(v)] }}>{v}</div>
              <div className="subtle" style={{ fontSize: 12.5, marginTop: 2 }}>out of 10</div>
            </div>
            <button className="btn ghost" style={{ width: 52, height: 52, borderRadius: '50%', padding: 0 }} onClick={() => setV(v + 1)} aria-label="Increase"><Icon name="plus" size={22} /></button>
          </div>
          <input type="range" min="0" max="10" step="1" value={v} onChange={(e) => setV(+e.target.value)} style={{ width: '100%', maxWidth: 460, accentColor: BAND_COLOR[bandOf(v)], height: 6 }} />
          <div className="row between" style={{ maxWidth: 460, margin: '6px auto 0' }}>
            <span className="subtle" style={{ fontSize: 12.5 }}>0 · Strongly disagree</span>
            <span className="subtle" style={{ fontSize: 12.5 }}>Strongly agree · 10</span>
          </div>
        </div>
        <Notice kind="privacy" title="This answer is confidential">Your individual responses are never shown to your organisation. They are combined anonymously with everyone else's.</Notice>
        <div className="row between" style={{ marginTop: 22, flexWrap: 'wrap', gap: 12 }}>
          <Button variant="quiet" icon="chevL" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>Previous</Button>
          <div className="spread">
            <Button variant="ghost" icon="save" onClick={() => { toast('Progress saved, you can finish later'); go('user/sets') }}>Save &amp; close</Button>
            {isLast ? <Button variant="primary" iconRight="arrow" onClick={() => go('user/submit')}>Finish set</Button> : <Button variant="primary" iconRight="chevR" onClick={() => setIdx(idx + 1)}>Next</Button>}
          </div>
        </div>
      </div>
    </div>
  )
}

export function UserSubmit() {
  const go = useGo()
  const [submitted, setSubmitted] = useState(false)
  const qs = QUESTION_SETS.find((q) => q.id === 'workload')!
  if (submitted) {
    return (
      <div className="appwrap" style={{ maxWidth: 620 }}>
        <div className="card pad" style={{ textAlign: 'center', padding: 'clamp(32px,5vw,56px)' }}>
          <div className="avatar" style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--band-good-100)', color: 'var(--band-good)', margin: '0 auto 18px' }}><Icon name="check" size={32} /></div>
          <h1 style={{ fontSize: 28, margin: '0 0 8px' }}>Thank you, that is submitted</h1>
          <p className="lead" style={{ fontSize: 16 }}>Your answers for <strong>{qs.title}</strong> are locked and added to the anonymous totals for {ORG.name}.</p>
          <div className="spread" style={{ justifyContent: 'center', marginTop: 22 }}>
            <Button variant="primary" iconRight="arrow" onClick={() => go('user/sets')}>Continue to next set</Button>
            <Button variant="ghost" onClick={() => go('user/dashboard')}>Back to dashboard</Button>
          </div>
        </div>
      </div>
    )
  }
  return (
    <div className="appwrap" style={{ maxWidth: 680 }}>
      <div className="crumbs"><a href="#" onClick={(e) => { e.preventDefault(); go('user/answer') }}>{qs.title}</a><span className="sep">/</span><span>Submit</span></div>
      <h1 className="ttl" style={{ marginBottom: 6 }}>Ready to submit {qs.title}?</h1>
      <p className="sub" style={{ marginBottom: 22 }}>You have answered all {STATEMENTS['workload'].length} statements in this area.</p>
      <Notice kind="warn" icon="lock" title="Your answers will lock after you submit">Once you make your final submission for this set, you will not be able to change your answers. You can still complete the other wellbeing areas afterwards.</Notice>
      <div className="card pad" style={{ marginTop: 18 }}>
        <Field label="Add an anonymous comment" optional help="Shared with your organisation as an anonymous note alongside this area's results. Please do not include anything that could identify you.">
          <textarea className="textarea" placeholder="Anything you would like to add about workload and capacity…"></textarea>
        </Field>
      </div>
      <div className="row between" style={{ marginTop: 22 }}>
        <Button variant="quiet" icon="chevL" onClick={() => go('user/answer')}>Back to questions</Button>
        <Button variant="primary" icon="send" onClick={() => { toast('Your answers have been submitted'); setSubmitted(true) }}>Submit final answers</Button>
      </div>
    </div>
  )
}
