import { useState } from 'react'
import { Icon, Button, Notice } from '../ui'
import { PeopleScene, HowFlowArt } from '../art'
import { useGo } from '../nav'
import { FAQS } from '../data'

export function PublicHome() {
  const go = useGo()
  const steps = [
    { icon: 'building', t: 'Register your organisation', d: 'Set up your charity in a few minutes and become its first admin.' },
    { icon: 'userPlus', t: 'Invite your people', d: 'Add staff, volunteers and trustees by email, they each get a secure link.' },
    { icon: 'clipboard', t: 'Run a wellbeing review', d: 'Everyone answers confidentially across eight wellbeing areas, at their own pace.' },
    { icon: 'bars', t: 'See aggregated results', d: 'View clear, anonymous results once enough people have taken part.' },
  ]
  return (
    <div className="page">
      <section style={{ background: 'var(--sky)' }}>
        <div className="wrap splitcols" style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: 48, alignItems: 'center', padding: 'clamp(40px,6vw,72px) var(--page-pad)' }}>
          <div>
            <div className="eyebrow">Wellbeing reviews for charities</div>
            <h1 style={{ fontSize: 'clamp(34px,5vw,54px)', lineHeight: 1.05, margin: '0 0 18px' }}>Understand how your people are really doing.</h1>
            <p className="lead" style={{ maxWidth: 540, marginBottom: 22 }}>The Wellbeing App is a simple, confidential way for charities and nonprofits to review wellbeing across the whole organisation, and act on what you find.</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px', display: 'grid', gap: 10, maxWidth: 540 }}>
              {['Gather confidential responses from your whole team', 'Get a wellbeing score across eight different areas', 'See where people agree, and where views differ most', 'Protect anonymity with built-in privacy thresholds'].map((t, i) => (
                <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 16 }}><Icon name="check" size={20} style={{ color: 'var(--band-good)', marginTop: 1 }} />{t}</li>
              ))}
            </ul>
            <div className="spread">
              <Button variant="primary" size="lg" iconRight="arrow" onClick={() => go('register')}>Register an organisation</Button>
              <Button variant="ghost" size="lg" onClick={() => go('how')}>See how it works</Button>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}><PeopleScene maxWidth={520} /></div>
        </div>
      </section>

      <section style={{ background: 'var(--orange)', padding: '40px 0' }}>
        <div className="wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28, flexWrap: 'wrap', textAlign: 'center' }}>
          <h2 style={{ margin: 0, color: 'var(--navy-900)', fontSize: 'clamp(22px,3vw,30px)' }}>Start your first wellbeing review, it is free for small charities.</h2>
          <Button variant="primary" size="lg" iconRight="arrow" onClick={() => go('register')}>Get started</Button>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 40px' }}>
            <div className="eyebrow">How it works</div>
            <h2 style={{ fontSize: 'var(--text-3xl)' }}>Four simple steps</h2>
            <p className="lead">No consultant, no spreadsheets. Set up a review, invite your people, and let The Wellbeing App do the rest.</p>
          </div>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>
            {steps.map((s, i) => {
              const tiles: string[][] = [['#FCEBC8', '#DA8E0C'], ['#E3EEF9', '#2f6093'], ['#DBF1EB', '#16715c'], ['#F8DEDC', '#c0392b']]
              const tile = tiles[i % 4]
              return (
                <div className="card pad" key={i} style={{ textAlign: 'left' }}>
                  <div className="avatar" style={{ width: 44, height: 44, borderRadius: 12, background: tile[0], color: tile[1] }}><Icon name={s.icon} size={22} /></div>
                  <div style={{ fontFamily: 'var(--font-display-black)', fontWeight: 900, color: 'var(--navy)', fontSize: 13, marginTop: 14 }}>STEP {i + 1}</div>
                  <h3 style={{ fontSize: 18, margin: '4px 0 8px' }}>{s.t}</h3>
                  <p className="muted" style={{ fontSize: 14.5, margin: 0 }}>{s.d}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section sky">
        <div className="wrap base splitcols" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
          <div>
            <div className="eyebrow">Confidential by design</div>
            <h2 style={{ fontSize: 'var(--text-3xl)' }}>Honest answers need real anonymity</h2>
            <p className="lead" style={{ fontSize: 17 }}>People only tell you the truth when they trust it is safe. That is why no one at your organisation, managers or admins, ever sees how an individual responded. Results are only ever shown anonymised and combined.</p>
            <p className="muted" style={{ fontSize: 15 }}>Results are aggregated across everyone who takes part, and stay hidden until at least five people have submitted.</p>
          </div>
          <div className="stack" style={{ gap: 14 }}>
            <Notice kind="privacy" title="Individual answers are never shown">Admins only ever see combined results, never a single person's responses.</Notice>
            <Notice kind="info" icon="users" title="Five-response threshold">Below five completed reviews, results stay locked to protect anonymity.</Notice>
            <Notice kind="success" icon="lock" title="Stored securely in the UK">Handled in line with UK GDPR, with only the minimum data we need.</Notice>
          </div>
        </div>
      </section>
    </div>
  )
}

export function PublicHow() {
  const go = useGo()
  const steps = [
    { icon: 'building', t: 'Register your organisation', d: 'Create your charity account and become its first admin. You will add a few details about your organisation and verify your email.' },
    { icon: 'userPlus', t: 'Invite staff and volunteers', d: 'Add people by email, individually or in bulk. Each receives a secure invitation to set up their own private account. You can invite trustees too.' },
    { icon: 'clipboard', t: 'People complete the review', d: 'Everyone works through eight short wellbeing areas at their own pace, rating statements from 0 to 10. Progress saves automatically, they can stop and continue later.' },
    { icon: 'bars', t: 'View aggregated results', d: 'Once at least five people submit, you will see clear, anonymous results: averages, highs, lows and the areas with the biggest spread of views.' },
    { icon: 'refresh', t: 'Take action and repeat', d: 'Use the results to focus conversations and plan changes. Run a fresh review each season to see how wellbeing shifts over time.' },
  ]
  return (
    <div className="page">
      <section style={{ background: 'var(--sky)' }}>
        <div className="wrap splitcols" style={{ padding: 'clamp(36px,5vw,60px) var(--page-pad)', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 40, alignItems: 'center' }}>
          <div>
            <div className="eyebrow">How it works</div>
            <h1 style={{ fontSize: 'clamp(30px,4vw,44px)', margin: '0 0 14px' }}>From sign-up to insight in five steps</h1>
            <p className="lead">A low-friction way to run organisation-wide wellbeing reviews, designed for small charities, trusted by senior teams and trustees.</p>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}><HowFlowArt maxWidth={360} /></div>
        </div>
      </section>
      <section className="section">
        <div className="wrap base" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {steps.map((s, i) => (
            <div className="card" key={i} style={{ display: 'grid', gridTemplateColumns: '64px 1fr', gap: 22, padding: 24, alignItems: 'start' }}>
              <div style={{ position: 'relative' }}>
                <div className="avatar" style={{ width: 56, height: 56, borderRadius: 14, fontSize: 0 }}><Icon name={s.icon} size={26} /></div>
                <span style={{ position: 'absolute', top: -8, right: -8, background: 'var(--orange)', color: 'var(--navy-900)', width: 26, height: 26, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 13 }}>{i + 1}</span>
              </div>
              <div>
                <h3 style={{ margin: '2px 0 8px', fontSize: 21 }}>{s.t}</h3>
                <p className="muted" style={{ margin: 0, fontSize: 15.5, maxWidth: 640 }}>{s.d}</p>
              </div>
            </div>
          ))}
          <div className="card pad" style={{ background: 'var(--navy)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap', border: 'none' }}>
            <div>
              <h3 style={{ color: '#fff', margin: '0 0 4px' }}>Ready to try it with your team?</h3>
              <p style={{ margin: 0, color: 'rgba(255,255,255,.85)' }}>Register your organisation and run your first review this week.</p>
            </div>
            <Button variant="orange" size="lg" iconRight="arrow" onClick={() => go('register')}>Register an organisation</Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export function PublicHelp() {
  const go = useGo()
  const [open, setOpen] = useState(0)
  return (
    <div className="page">
      <section style={{ background: 'var(--sky)' }}>
        <div className="wrap" style={{ padding: 'clamp(36px,5vw,60px) var(--page-pad)', maxWidth: 760 }}>
          <div className="eyebrow">Help and support</div>
          <h1 style={{ fontSize: 'clamp(30px,4vw,44px)', margin: '0 0 14px' }}>Questions, answered</h1>
          <p className="lead">Everything you need to know about anonymity, visibility, your data and how reviews work. Cannot find your answer? We are a friendly email away.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap base" style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 36, alignItems: 'start' }}>
          <div>
            <Notice kind="privacy" title="The short version on anonymity">No one at your organisation can see how you personally answered. Admins only see results combined and anonymised across everyone, and only once at least five people have submitted.</Notice>
            <div className="card" style={{ marginTop: 18, overflow: 'hidden' }}>
              {FAQS.map((f, i) => (
                <div key={i} style={{ borderBottom: i < FAQS.length - 1 ? '1px solid var(--divider)' : 'none' }}>
                  <button onClick={() => setOpen(open === i ? -1 : i)} style={{ width: '100%', textAlign: 'left', background: open === i ? 'var(--navy-50)' : '#fff', border: 'none', padding: '18px 22px', display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'center' }}>
                    <span style={{ fontWeight: 600, fontSize: 16, color: 'var(--navy-900)' }}>{f.q}</span>
                    <Icon name="chevD" size={20} style={{ color: 'var(--navy)', transform: open === i ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }} />
                  </button>
                  {open === i && <div style={{ padding: '0 22px 20px', color: 'var(--fg-muted)', fontSize: 15, lineHeight: 1.6, maxWidth: 620 }}>{f.a}</div>}
                </div>
              ))}
            </div>
          </div>
          <aside className="stack" style={{ gap: 16, position: 'sticky', top: 88 }}>
            <div className="card pad">
              <h3 style={{ fontSize: 18, margin: '0 0 6px' }}>Contact support</h3>
              <p className="muted" style={{ fontSize: 14.5, margin: '0 0 14px' }}>Our team will either help you straight away, or find the right person who can.</p>
              <div className="row" style={{ marginBottom: 10 }}><Icon name="mail" size={18} style={{ color: 'var(--navy)' }} /><a href="#">help@thewellbeingapp.org.uk</a></div>
              <div className="row muted" style={{ fontSize: 14 }}><Icon name="clock" size={18} style={{ color: 'var(--navy)' }} />Mon to Fri, 9am to 5pm</div>
            </div>
            <div className="card pad">
              <h3 style={{ fontSize: 18, margin: '0 0 6px' }}>New here?</h3>
              <p className="muted" style={{ fontSize: 14.5, margin: '0 0 14px' }}>See the five steps from sign-up to insight.</p>
              <Button variant="ghost" block iconRight="arrow" onClick={() => go('how')}>How it works</Button>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
