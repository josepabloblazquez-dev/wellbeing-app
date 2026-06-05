import { useNavigate, useLocation } from 'react-router-dom'
import { Brand, Button, Icon, Avatar } from './ui'
import { ORG } from './data'

export type Ctx = 'public' | 'auth' | 'admin' | 'user' | 'sa'

// Demo route keys -> real paths, so screen handlers read like the reference.
export const ROUTE_PATH: Record<string, string> = {
  home: '/', how: '/how-it-works', help: '/help',
  login: '/login', register: '/register', verify: '/verify', accept: '/accept',
  'admin/onboarding': '/app/onboarding', 'admin/dashboard': '/app/dashboard',
  'admin/reviews': '/app/reviews', 'admin/create': '/app/reviews/new',
  'admin/users': '/app/users', 'admin/results': '/app/results', 'admin/settings': '/app/settings',
  'user/dashboard': '/me', 'user/sets': '/me/sets', 'user/answer': '/me/answer', 'user/submit': '/me/submit',
  'sa/dashboard': '/superadmin',
}

export type Go = (key: string) => void
export function useGo(): Go {
  const navigate = useNavigate()
  return (key: string) => { navigate(ROUTE_PATH[key] || '/'); window.scrollTo(0, 0) }
}

export function ctxForPath(p: string): Ctx {
  if (p.startsWith('/app')) return 'admin'
  if (p.startsWith('/me')) return 'user'
  if (p.startsWith('/superadmin')) return 'sa'
  if (['/login', '/register', '/verify', '/accept'].some((x) => p.startsWith(x))) return 'auth'
  return 'public'
}

const NAVS: Record<string, [string, string][]> = {
  public: [['home', 'Home'], ['how', 'How it works'], ['help', 'Help and support']],
  admin: [['admin/dashboard', 'Dashboard'], ['admin/reviews', 'Reviews'], ['admin/users', 'People'], ['admin/results', 'Results']],
  user: [['user/dashboard', 'My review'], ['user/sets', 'Question sets']],
  sa: [['sa/dashboard', 'Platform']],
}
const ROLE_HOME: Record<string, string> = { public: 'home', admin: 'admin/dashboard', user: 'user/dashboard', sa: 'sa/dashboard' }

export function TopNav() {
  const loc = useLocation()
  const go = useGo()
  const ctx = ctxForPath(loc.pathname)
  const items = NAVS[ctx] || NAVS.public
  const signedIn = ctx === 'admin' || ctx === 'user' || ctx === 'sa'
  const isActive = (key: string) => ROUTE_PATH[key] === loc.pathname

  return (
    <header className="topnav">
      <div className="topnav-inner">
        <Brand onClick={() => go(signedIn ? ROLE_HOME[ctx] : 'home')} />
        {ctx === 'sa'
          ? <span className="badge admin" style={{ marginLeft: 4 }}>DSC superadmin</span>
          : <nav className="nav-menu main">{items.map(([r, l]) => (
              <a key={r} href="#" className={isActive(r) ? 'active' : ''} onClick={(e) => { e.preventDefault(); go(r) }}>{l}</a>
            ))}</nav>}
        <div className="nav-right">
          {!signedIn ? (
            <>
              <Button variant="ghost" size="sm" onClick={() => go('login')}>Log in</Button>
              <span className="hide-sm"><Button variant="primary" size="sm" iconRight="arrow" onClick={() => go('register')}>Register an organisation</Button></span>
            </>
          ) : (
            <div className="row" style={{ gap: 12 }}>
              {ctx === 'admin' && <span className="muted hide-sm" style={{ fontSize: 13.5, fontWeight: 600 }}><Icon name="building" size={15} style={{ verticalAlign: '-2px' }} /> {ORG.name}</span>}
              {ctx === 'admin' && <button className="btn quiet sm hide-sm" title="Settings" onClick={() => go('admin/settings')}><Icon name="settings" size={18} /></button>}
              <Avatar name={ctx === 'user' ? 'Tom Selby' : ctx === 'sa' ? 'DSC Admin' : 'Amara Okonkwo'} tone={ctx === 'user' ? 'sky' : ctx === 'sa' ? 'orange' : ''} />
              <button className="btn quiet sm hide-sm" title="Log out" onClick={() => go('home')}><Icon name="logout" size={17} /></button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export function Footer({ slim }: { slim?: boolean }) {
  const go = useGo()
  if (slim) {
    return (
      <footer className="foot" style={{ padding: '24px 0' }}>
        <div className="foot-inner row between" style={{ flexWrap: 'wrap', gap: 14 }}>
          <span style={{ fontSize: 13, opacity: .8 }}>© 2026 The Wellbeing App · A Directory of Social Change product</span>
          <div className="row" style={{ gap: 18, fontSize: 13 }}><a href="#">Privacy</a><a href="#">Accessibility</a><a href="#">Data stored in the UK</a></div>
        </div>
      </footer>
    )
  }
  return (
    <footer className="foot">
      <div className="foot-inner">
        <div className="cols">
          <div>
            <Brand inverse />
            <p style={{ color: 'rgba(255,255,255,.78)', fontSize: 14, marginTop: 16, maxWidth: 280 }}>Confidential, organisation-wide wellbeing reviews for charities and nonprofits.</p>
            <div className="row" style={{ gap: 8, marginTop: 14, color: 'rgba(255,255,255,.7)', fontSize: 12.5 }}><Icon name="shieldCheck" size={15} /> Stored securely in the UK · UK GDPR</div>
          </div>
          <div>
            <h5>Product</h5>
            <ul>
              <li><a href="#" onClick={(e) => { e.preventDefault(); go('how') }}>How it works</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); go('register') }}>Register an organisation</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); go('login') }}>Log in</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); go('help') }}>Help and support</a></li>
            </ul>
          </div>
          <div>
            <h5>About</h5>
            <ul>
              <li><a href="#">About the app</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); go('help') }}>FAQs</a></li>
              <li><a href="#">Accessibility statement</a></li>
              <li><a href="#">Privacy policy</a></li>
              <li><a href="#">Contact us</a></li>
            </ul>
          </div>
          <div>
            <h5>Brought to you by</h5>
            <div className="funders">
              <img src="/assets/dsc-logo-strap.svg" alt="Directory of Social Change" />
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,.7)', margin: 0 }}>The UK charity helping you help others since 1974.</p>
            </div>
          </div>
        </div>
        <div className="meta">
          <span>© 2026 The Wellbeing App · A Directory of Social Change product</span>
          <span>DSC registered charity 800517</span>
          <span>Data stored securely in the UK</span>
        </div>
      </div>
    </footer>
  )
}

export function DevBar() {
  const loc = useLocation()
  const go = useGo()
  const ctx = ctxForPath(loc.pathname)
  const roles: [string, string][] = [['public', 'Public'], ['admin', 'Org admin'], ['user', 'Standard user'], ['sa', 'Superadmin']]
  return (
    <div className="devbar enabled">
      <span className="dot" /><span className="lbl">Preview</span>
      <div className="seg">
        {roles.map(([r, l]) => (
          <button key={r} className={ctx === r || (ctx === 'auth' && r === 'public') ? 'on' : ''} onClick={() => go(ROLE_HOME[r])}>{l}</button>
        ))}
      </div>
      <span className="spacer" />
      <span className="hint">Demo build with sample data</span>
    </div>
  )
}
