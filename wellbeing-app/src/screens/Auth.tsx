import { useState, type ReactNode } from 'react'
import { Icon, Button, Field, Notice, Brand, Progress } from '../ui'
import { toast } from '../toast'
import { useGo } from '../nav'

function AuthShell({ children, art }: { children: ReactNode; art?: ReactNode }) {
  return (
    <div className="page" style={{ background: 'var(--sky-soft)' }}>
      <div className="wrap splitcols" style={{ display: 'grid', gridTemplateColumns: art ? '1fr 1fr' : '1fr', gap: 48, alignItems: 'center', padding: 'clamp(32px,5vw,64px) var(--page-pad)', maxWidth: art ? 1080 : 520 }}>
        {children}
        {art}
      </div>
    </div>
  )
}

function AuthAside({ title, points }: { title: string; points: string[] }) {
  return (
    <aside className="art-col" style={{ background: 'var(--navy)', borderRadius: 'var(--radius-xl)', padding: 36, color: '#fff', alignSelf: 'stretch', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <Brand inverse />
      <h2 style={{ color: '#fff', marginTop: 28, fontSize: 26, lineHeight: 1.2 }}>{title}</h2>
      <ul style={{ listStyle: 'none', padding: 0, margin: '20px 0 0', display: 'grid', gap: 14 }}>
        {points.map((p, i) => (
          <li key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', color: 'rgba(255,255,255,.9)', fontSize: 15.5, lineHeight: 1.5 }}><Icon name="check" size={20} style={{ color: 'var(--orange)', marginTop: 1 }} />{p}</li>
        ))}
      </ul>
    </aside>
  )
}

export function Login() {
  const go = useGo()
  const [forgot, setForgot] = useState(false)
  const [sent, setSent] = useState(false)
  const [email, setEmail] = useState('amara.okonkwo@riverside-mind.org.uk')
  const [pwd, setPwd] = useState('')
  const [err, setErr] = useState('')
  const submit = () => {
    if (!email.includes('@')) { setErr('Please enter a valid email address.'); return }
    if (!pwd) { setErr('Please enter your password.'); return }
    if (pwd.toLowerCase() === 'wrong') { setErr('Email or password not recognised. Please try again.'); return }
    setErr(''); toast('Signed in to Riverside Mind'); go('admin/dashboard')
  }
  return (
    <AuthShell art={<AuthAside title="Welcome back" points={['Pick up any review exactly where you left off', 'Track completion across your organisation', 'View confidential, aggregated wellbeing results']} />}>
      <div className="card pad" style={{ padding: 'clamp(24px,3vw,36px)' }}>
        {!forgot ? (
          <>
            <h1 style={{ fontSize: 28, margin: '0 0 6px' }}>Log in</h1>
            <p className="muted" style={{ margin: '0 0 24px' }}>Sign in to your Wellbeing App account.</p>
            {err && <Notice kind="warn" icon="alert">{err}</Notice>}
            <Field label="Email address"><input className={'input' + (err && !email.includes('@') ? ' err' : '')} type="email" value={email} onChange={(e) => { setEmail(e.target.value); setErr('') }} /></Field>
            <Field label="Password"><input className={'input' + (err && (!pwd || pwd.toLowerCase() === 'wrong') ? ' err' : '')} type="password" value={pwd} onChange={(e) => { setPwd(e.target.value); setErr('') }} placeholder="••••••••••" /></Field>
            <div className="row between" style={{ marginBottom: 22 }}>
              <label className="checkrow" style={{ fontSize: 13.5 }}><input type="checkbox" defaultChecked />Keep me signed in</label>
              <a href="#" onClick={(e) => { e.preventDefault(); setForgot(true); setErr('') }} style={{ fontSize: 14, fontWeight: 600 }}>Forgotten password?</a>
            </div>
            <Button variant="primary" block size="lg" iconRight="arrow" onClick={submit}>Log in</Button>
            <div className="row" style={{ justifyContent: 'center', marginTop: 18, fontSize: 14.5 }}>
              <span className="muted">New to The Wellbeing App?</span>
              <a href="#" onClick={(e) => { e.preventDefault(); go('register') }} style={{ fontWeight: 600 }}>Register an organisation</a>
            </div>
          </>
        ) : (
          <>
            <h1 style={{ fontSize: 28, margin: '0 0 6px' }}>Reset your password</h1>
            <p className="muted" style={{ margin: '0 0 24px' }}>Enter your email and we will send you a secure link to set a new password.</p>
            {sent
              ? <Notice kind="success" title="Check your inbox">If an account exists for that email, a reset link is on its way. The link expires after 60 minutes, remember to check your spam folder.</Notice>
              : <Field label="Email address" help="The link expires after 60 minutes."><input className="input" type="email" placeholder="you@yourcharity.org.uk" /></Field>}
            <div style={{ marginTop: 18 }}>
              {sent
                ? <Button variant="ghost" block onClick={() => { setForgot(false); setSent(false) }}>Back to log in</Button>
                : <Button variant="primary" block size="lg" icon="mail" onClick={() => { setSent(true); toast('Reset link sent') }}>Send reset link</Button>}
            </div>
          </>
        )}
      </div>
    </AuthShell>
  )
}

export function Register() {
  const go = useGo()
  const [step, setStep] = useState(1)
  const [accepted, setAccepted] = useState(false)
  const total = 3
  return (
    <AuthShell art={<AuthAside title="Set your charity up in minutes" points={['You will be your organisation first admin', 'Invite staff, volunteers and trustees once you are in', 'No card details, free to get started', 'Your data stays in the UK and is never sold']} />}>
      <div className="card pad" style={{ padding: 'clamp(24px,3vw,36px)' }}>
        <div className="row between" style={{ marginBottom: 6 }}>
          <h1 style={{ fontSize: 26, margin: 0 }}>Register your organisation</h1>
          <span className="muted" style={{ fontSize: 13.5, fontWeight: 600 }}>Step {step} of {total}</span>
        </div>
        <Progress value={step} total={total} thin />
        <div style={{ marginTop: 24 }}>
          {step === 1 && (
            <>
              <h3 style={{ fontSize: 17, margin: '0 0 16px' }}>About your organisation</h3>
              <Field label="Organisation name"><input className="input" placeholder="e.g. Riverside Mind" /></Field>
              <div className="formgrid">
                <Field label="Charity / company number" optional><input className="input" placeholder="1180042" /></Field>
                <Field label="Organisation type"><select className="select"><option>Registered charity</option><option>CIC</option><option>Charitable trust</option><option>Other nonprofit</option></select></Field>
                <Field label="Approx. number of people" help="Staff, volunteers and trustees."><input className="input" type="number" placeholder="28" /></Field>
                <Field label="Region"><select className="select"><option>England &amp; Wales</option><option>Scotland</option><option>Northern Ireland</option></select></Field>
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <h3 style={{ fontSize: 17, margin: '0 0 16px' }}>Your admin account</h3>
              <div className="formgrid">
                <Field label="First name"><input className="input" placeholder="Amara" /></Field>
                <Field label="Last name"><input className="input" placeholder="Okonkwo" /></Field>
                <Field label="Your role" optional className="full"><input className="input" placeholder="e.g. Operations Manager" /></Field>
                <Field label="Work email" help="We will send a verification link here."><input className="input" type="email" placeholder="you@yourcharity.org.uk" /></Field>
                <Field label="Phone" optional><input className="input" type="tel" placeholder="07700 900000" /></Field>
                <Field label="Create password" className="full" help="At least 10 characters."><input className="input" type="password" /></Field>
              </div>
            </>
          )}
          {step === 3 && (
            <>
              <h3 style={{ fontSize: 17, margin: '0 0 16px' }}>Privacy and consent</h3>
              <Notice kind="privacy" title="How we protect your people">Individual answers are never shown to your organisation. Results are only ever aggregated and anonymised, and stay hidden until at least five people have submitted.</Notice>
              <div className="stack" style={{ gap: 14, margin: '20px 0' }}>
                <label className="checkrow"><input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} />I agree to the <a href="#">terms of use</a> and <a href="#">privacy policy</a>, and confirm I am authorised to register this organisation.</label>
                <label className="checkrow"><input type="checkbox" />Email me occasional product updates and wellbeing tips (optional).</label>
              </div>
              <Notice kind="warn" icon="mail" title="Check your spam folder">Your verification email comes from <strong style={{ display: 'inline' }}>no-reply@thewellbeingapp.org.uk</strong>. Charity mail filters often catch it, if it is not in your inbox, look in spam or junk.</Notice>
            </>
          )}
        </div>
        <div className="row between" style={{ marginTop: 26 }}>
          {step > 1 ? <Button variant="quiet" icon="chevL" onClick={() => setStep(step - 1)}>Back</Button> : <a href="#" onClick={(e) => { e.preventDefault(); go('login') }} style={{ fontSize: 14.5, fontWeight: 600 }}>Already registered? Log in</a>}
          {step < total
            ? <Button variant="primary" iconRight="arrow" onClick={() => setStep(step + 1)}>Continue</Button>
            : <Button variant="primary" iconRight="arrow" disabled={!accepted} onClick={() => { toast('Organisation created, verify your email'); go('verify') }}>Create organisation</Button>}
        </div>
      </div>
    </AuthShell>
  )
}

export function Verify() {
  const go = useGo()
  return (
    <AuthShell>
      <div className="card pad" style={{ padding: 'clamp(28px,4vw,40px)', textAlign: 'center' }}>
        <div className="avatar" style={{ width: 60, height: 60, borderRadius: '50%', background: 'var(--sky)', color: '#2f6093', margin: '0 auto 18px' }}><Icon name="mail" size={28} /></div>
        <h1 style={{ fontSize: 26, margin: '0 0 8px' }}>Check your inbox</h1>
        <p className="muted" style={{ margin: '0 auto 20px', maxWidth: 380, fontSize: 15.5 }}>We have sent a verification link to <strong style={{ color: 'var(--navy-900)' }}>you@yourcharity.org.uk</strong>. Click it to confirm your email and finish setting up Riverside Mind.</p>
        <Notice kind="warn" icon="mail" title="Cannot see it?">The email comes from <strong style={{ display: 'inline' }}>no-reply@thewellbeingapp.org.uk</strong>. Charity mail filters often catch it, please check your spam or junk folder.</Notice>
        <div className="stack" style={{ gap: 10, marginTop: 22 }}>
          <Button variant="primary" block iconRight="arrow" onClick={() => { toast('Email verified'); go('admin/onboarding') }}>I have verified my email</Button>
          <Button variant="quiet" onClick={() => toast('Verification email resent', 'info')}>Resend the email</Button>
        </div>
      </div>
    </AuthShell>
  )
}

export function AcceptInvite() {
  const go = useGo()
  const [accepted, setAccepted] = useState(false)
  return (
    <AuthShell art={<AuthAside title="You have been invited" points={['Your answers are completely confidential', 'It takes about 25 minutes, save and finish later', 'No one can see how you personally responded']} />}>
      <div className="card pad" style={{ padding: 'clamp(24px,3vw,36px)' }}>
        <div className="row" style={{ gap: 12, marginBottom: 18 }}>
          <span className="avatar orange" style={{ width: 44, height: 44, borderRadius: 12 }}><Icon name="building" size={22} /></span>
          <div><div className="muted" style={{ fontSize: 13 }}>Invitation from</div><div style={{ fontWeight: 700, color: 'var(--navy-900)', fontSize: 17 }}>Riverside Mind</div></div>
        </div>
        <p style={{ fontSize: 15.5, color: 'var(--fg-muted)', margin: '0 0 20px' }}><strong style={{ color: 'var(--navy-900)' }}>Amara Okonkwo</strong> (Operations Manager) has invited you to take part in Riverside Mind's <strong style={{ color: 'var(--navy-900)' }}>Spring 2026 wellbeing review</strong> as a <strong style={{ color: 'var(--navy-900)' }}>Peer Support Volunteer</strong>.</p>
        <Notice kind="privacy" title="Your answers stay private">Set up your account below. Nothing you submit is ever linked to you, Riverside Mind only sees combined, anonymous results.</Notice>
        <div style={{ marginTop: 20 }}>
          <Field label="Your name"><input className="input" defaultValue="Jordan Blake" /></Field>
          <Field label="Email address" help="This is where your invitation was sent."><input className="input" type="email" defaultValue="jordan.blake@riverside-mind.org.uk" readOnly style={{ background: 'var(--dsc-grey-50)' }} /></Field>
          <Field label="Create a password" help="At least 10 characters."><input className="input" type="password" /></Field>
          <label className="checkrow" style={{ marginTop: 4 }}><input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} />I agree to the <a href="#">terms of use</a> and <a href="#">privacy policy</a>.</label>
        </div>
        <div style={{ marginTop: 22 }}>
          <Button variant="primary" block size="lg" iconRight="arrow" disabled={!accepted} onClick={() => { toast('Welcome, your account is ready'); go('user/dashboard') }}>Create account &amp; start</Button>
        </div>
      </div>
    </AuthShell>
  )
}
