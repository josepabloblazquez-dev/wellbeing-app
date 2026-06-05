// Demo data for The Wellbeing App, mirroring the Claude Design reference.
// Shapes here are display-oriented; types.ts holds the normalised,
// Supabase-ready model that this maps onto for a real backend.

export type IconName = string

export interface QuestionSetD {
  id: string; n: number; title: string; icon: IconName
  desc: string; mins: number; score: number
}

export const ORG = {
  name: 'Riverside Mind', short: 'Riverside', people: 28,
  charityNo: '1180042', region: 'England & Wales',
  about: 'Community mental health support and advocacy across the Riverside area since 2009.',
}

export const QUESTION_SETS: QuestionSetD[] = [
  { id: 'leadership', n: 1, title: 'Leadership and culture', icon: 'award', desc: 'How well leaders set direction, model our values and build trust across the charity.', mins: 4, score: 7.8 },
  { id: 'workload', n: 2, title: 'Workload and capacity', icon: 'activity', desc: 'Whether expectations are realistic and people have the capacity to do their work well.', mins: 4, score: 4.9 },
  { id: 'communication', n: 3, title: 'Communication', icon: 'msg', desc: 'How clearly priorities, decisions and changes are shared across teams and volunteers.', mins: 3, score: 6.4 },
  { id: 'safety', n: 4, title: 'Psychological safety', icon: 'shield', desc: 'Whether people feel able to speak up, raise concerns and make mistakes safely.', mins: 4, score: 5.6 },
  { id: 'inclusion', n: 5, title: 'Inclusion and belonging', icon: 'users', desc: 'Whether people feel respected, included and able to be themselves at work.', mins: 4, score: 7.1 },
  { id: 'support', n: 6, title: 'Support and development', icon: 'heart', desc: 'Access to supervision, support and opportunities to learn and grow.', mins: 3, score: 6.0 },
  { id: 'policies', n: 7, title: 'Policies and practice', icon: 'clipboard', desc: 'Whether policies are clear, fair and actually followed in day-to-day practice.', mins: 3, score: 6.8 },
  { id: 'overall', n: 8, title: 'Overall wellbeing', icon: 'shieldCheck', desc: 'A short overall reflection on wellbeing, balance and how sustainable work feels.', mins: 3, score: 6.2 },
]

export const STATEMENTS: Record<string, string[]> = {
  leadership: [
    'Leaders communicate clearly about our priorities.',
    'I trust the senior team to act in the best interests of the people we support.',
    'Our leaders model the values we say matter to us.',
    'Decisions about how we work are made fairly.',
    'Leaders are visible and approachable when I need them.',
  ],
  workload: [
    'Workload expectations are realistic and manageable.',
    'I have enough time to do my work to a standard I am proud of.',
    'I can take my breaks and annual leave without feeling guilty.',
    'When demand is high, we get the support we need to cope.',
    'I rarely feel I have to work extra hours just to keep up.',
  ],
  communication: [
    'I find out about changes that affect me in good time.',
    'Information flows well between staff and volunteers.',
    'I understand how my work contributes to our mission.',
  ],
  safety: [
    'There are clear routes to raise concerns safely.',
    'People here feel able to ask for help when they need it.',
    'I can disagree with a decision without fear of being penalised.',
    'Mistakes are treated as a chance to learn, not to blame.',
  ],
  inclusion: [
    'People feel respected and included.',
    'I can be myself at work.',
    'Everyone has a fair chance to contribute and progress.',
  ],
  support: [
    'I have access to the support I need to do my role well.',
    'I have regular, useful conversations about my work and development.',
    'Volunteers are supported as well as paid staff.',
  ],
  policies: [
    'Our policies are clear and easy to find.',
    'Policies are applied fairly and consistently.',
    'Day-to-day practice matches what our policies say.',
  ],
  overall: [
    'On balance, working here is good for my wellbeing.',
    'The way we work feels sustainable over the long term.',
    'I would recommend Riverside Mind as a good place to work or volunteer.',
  ],
}

export interface CategoryResult {
  id: string; avg: number; prev: number; bench: number; low: number; high: number
  title: string; icon: string; delta: number; range: number
}

export const CATEGORY_RESULTS: CategoryResult[] = ([
  { id: 'leadership', avg: 7.8, prev: 7.4, bench: 7.1, low: 5.4, high: 9.6 },
  { id: 'workload', avg: 4.9, prev: 5.6, bench: 5.4, low: 2.3, high: 7.1 },
  { id: 'communication', avg: 6.4, prev: 6.1, bench: 6.3, low: 4.2, high: 8.3 },
  { id: 'safety', avg: 5.6, prev: 5.2, bench: 6.0, low: 3.1, high: 8.0 },
  { id: 'inclusion', avg: 7.1, prev: 7.0, bench: 6.8, low: 5.2, high: 9.2 },
  { id: 'support', avg: 6.0, prev: 6.3, bench: 6.2, low: 3.8, high: 8.4 },
  { id: 'policies', avg: 6.8, prev: 6.6, bench: 6.5, low: 4.9, high: 8.7 },
  { id: 'overall', avg: 6.2, prev: 6.4, bench: 6.3, low: 4.0, high: 8.5 },
]).map((c) => {
  const qs = QUESTION_SETS.find((q) => q.id === c.id)!
  return { ...c, title: qs.title, icon: qs.icon, delta: +(c.avg - c.prev).toFixed(1), range: +(c.high - c.low).toFixed(1) }
})

export const LOW_STATEMENTS = [
  { text: 'I have enough time to do my work to a standard I am proud of.', set: 'Workload and capacity', score: 4.3 },
  { text: 'When demand is high, we get the support we need to cope.', set: 'Workload and capacity', score: 4.6 },
  { text: 'I can disagree with a decision without fear of being penalised.', set: 'Psychological safety', score: 5.1 },
  { text: 'I have regular, useful conversations about my work and development.', set: 'Support and development', score: 5.4 },
  { text: 'There are clear routes to raise concerns safely.', set: 'Psychological safety', score: 5.5 },
]

export const ACTIONS: Record<string, string> = {
  workload: 'Review caseloads and cover arrangements before the summer. A short workload check-in at team meetings can surface pressure early.',
  safety: 'Reaffirm how concerns can be raised and what happens next. Consider a named contact or an anonymous route for sensitive issues.',
  support: 'More regular supervision would help, especially for helpline and peer-support volunteers.',
}

export const COMMENTS = [
  { set: 'Workload and capacity', text: 'We have been stretched thin since the outreach grant ended. People are covering several roles and it is starting to show.' },
  { set: 'Leadership and culture', text: 'The new CEO has been really visible this year and it has made a genuine difference to morale.' },
  { set: 'Psychological safety', text: 'I would feel more confident raising concerns if it was clearer what happens after you do.' },
  { set: 'Support and development', text: 'Regular supervision for volunteers on the helpline would make a big difference.' },
]

export const BENCHMARK_LABEL = 'UK charities (DSC sector benchmark)'

export interface UserD {
  name: string; email: string; title: string; type: string
  role: 'admin' | 'user'; invite: 'active' | 'invited'
  done: 'done' | 'pending' | 'notstarted'; last: string
}

export const USERS: UserD[] = [
  { name: 'Amara Okonkwo', email: 'amara.okonkwo@riverside-mind.org.uk', title: 'Operations Manager', type: 'Staff', role: 'admin', invite: 'active', done: 'done', last: 'Today' },
  { name: 'Daniel Reeve', email: 'daniel.reeve@riverside-mind.org.uk', title: 'Chief Executive', type: 'Staff', role: 'admin', invite: 'active', done: 'done', last: '2 days ago' },
  { name: 'Priya Nair', email: 'priya.nair@riverside-mind.org.uk', title: 'Services Manager', type: 'Staff', role: 'user', invite: 'active', done: 'done', last: '3 days ago' },
  { name: 'Tom Selby', email: 'tom.selby@riverside-mind.org.uk', title: 'Support Worker', type: 'Staff', role: 'user', invite: 'active', done: 'pending', last: 'Yesterday' },
  { name: 'Fatima Hassan', email: 'fatima.hassan@riverside-mind.org.uk', title: 'Volunteer Coordinator', type: 'Staff', role: 'user', invite: 'active', done: 'done', last: '4 days ago' },
  { name: 'Jordan Blake', email: 'jordan.blake@riverside-mind.org.uk', title: 'Peer Support Volunteer', type: 'Volunteer', role: 'user', invite: 'active', done: 'notstarted', last: '6 days ago' },
  { name: 'Sandra Phillips', email: 'sandra.phillips@riverside-mind.org.uk', title: 'Advocacy Worker', type: 'Staff', role: 'user', invite: 'active', done: 'done', last: '5 days ago' },
  { name: 'Liam Doyle', email: 'liam.doyle@riverside-mind.org.uk', title: 'Fundraising Officer', type: 'Staff', role: 'user', invite: 'invited', done: 'notstarted', last: '—' },
  { name: 'Grace Adeyemi', email: 'grace.adeyemi@riverside-mind.org.uk', title: 'Trustee', type: 'Trustee', role: 'user', invite: 'active', done: 'done', last: '3 days ago' },
  { name: 'Robert Finch', email: 'robert.finch@riverside-mind.org.uk', title: 'Chair of Trustees', type: 'Trustee', role: 'user', invite: 'invited', done: 'notstarted', last: '—' },
  { name: 'Mei Lin Chow', email: 'meilin.chow@riverside-mind.org.uk', title: 'Helpline Volunteer', type: 'Volunteer', role: 'user', invite: 'active', done: 'pending', last: 'Yesterday' },
  { name: 'Stephen Ward', email: 'stephen.ward@riverside-mind.org.uk', title: 'Finance Officer', type: 'Staff', role: 'user', invite: 'active', done: 'done', last: '2 days ago' },
]

export interface ReviewD {
  id: string; name: string; status: 'open' | 'closed' | 'draft' | 'expired'
  start: string; expiry: string; daysLeft: number; invited: number; completed: number; sets: number
}

export const REVIEWS: ReviewD[] = [
  { id: 'r-2026s', name: 'Spring 2026 wellbeing review', status: 'open', start: '6 May 2026', expiry: '6 Jun 2026', daysLeft: 8, invited: 28, completed: 23, sets: 8 },
  { id: 'r-2025a', name: 'Autumn 2025 wellbeing review', status: 'closed', start: '1 Oct 2025', expiry: '1 Nov 2025', daysLeft: 0, invited: 26, completed: 24, sets: 8 },
  { id: 'r-2026q3', name: 'Summer 2026 pulse check', status: 'draft', start: '—', expiry: '14 Aug 2026', daysLeft: 0, invited: 0, completed: 0, sets: 8 },
  { id: 'r-2025s', name: 'Spring 2025 wellbeing review', status: 'expired', start: '5 May 2025', expiry: '5 Jun 2025', daysLeft: 0, invited: 22, completed: 14, sets: 6 },
]

export const SA_ORGS = [
  { name: 'Riverside Mind', type: 'Registered charity', people: 28, reviews: 4, status: 'Active', joined: 'Feb 2026' },
  { name: 'Northfield Carers', type: 'Registered charity', people: 18, reviews: 2, status: 'Active', joined: 'Mar 2026' },
  { name: 'Open Door Youth', type: 'Registered charity', people: 27, reviews: 1, status: 'Active', joined: 'Apr 2026' },
  { name: 'The Bridge Project', type: 'CIC', people: 9, reviews: 1, status: 'Trial', joined: 'May 2026' },
  { name: 'Coastline Advocacy', type: 'Registered charity', people: 31, reviews: 3, status: 'Active', joined: 'Jan 2026' },
]

export const FAQS = [
  { q: 'Can my manager see my individual answers?', a: 'No. The Wellbeing App is built so that no one at your organisation, including your manager or your organisation admin, can see how you personally answered. Results are only ever shown combined and anonymised across everyone who took part.' },
  { q: 'When do results become visible?', a: 'Aggregated results stay hidden until at least five people have submitted a review. Below that threshold, admins see completion status only. This protects anonymity in smaller teams, and the same rule applies to any group breakdown.' },
  { q: 'What does the 0 to 10 scale mean?', a: 'Each statement is rated from 0 (strongly disagree) to 10 (strongly agree). A higher score means a more positive response, so higher averages are better for wellbeing.' },
  { q: 'Can I save my answers and finish later?', a: 'Yes. Your progress saves automatically as you go. You can close the review and pick up exactly where you left off, any time before it closes.' },
  { q: 'What happens after I submit?', a: 'Once you make a final submission for a set, your answers are locked and added to the anonymous totals. You can add an optional anonymous comment for each set before you submit.' },
  { q: 'Who can take part?', a: 'Anyone your organisation admin invites: staff, volunteers or trustees. Each person receives an email invitation with a secure link to set up their account.' },
  { q: 'Is our data secure?', a: 'Responses are stored securely in the UK and handled in line with UK GDPR. We only ever process the minimum data needed to run your wellbeing reviews, and we never sell it.' },
  { q: 'I have not received my invitation email.', a: 'Invitations come from no-reply@thewellbeingapp.org.uk. Please check your spam or junk folder first, charity mail filters often catch them. If it still has not arrived, ask your admin to resend it.' },
]
