// Data model for The Wellbeing App.
// Field names mirror the planning docs (wba_* tables) so this maps cleanly
// onto Supabase/Postgres tables later. IDs are strings (UUID-ready).

export type Role = 'standard_user' | 'organisation_admin' | 'dsc_superadmin'

export interface Profile {
  id: string
  full_name: string
  email: string
}

export interface Organisation {
  id: string
  name: string
  slug: string
  turnover_band: string
  charity_number: string
  area_of_work: string
  status: 'active' | 'suspended'
  created_at: string
}

export interface Membership {
  id: string
  organisation_id: string
  user_id: string
  role: Exclude<Role, 'dsc_superadmin'>
  membership_status: 'invited' | 'active' | 'removed'
}

export interface Review {
  id: string
  organisation_id: string
  name: string
  expires_at: string
  status: 'draft' | 'open' | 'closed' | 'expired'
  created_at: string
}

export interface QuestionSet {
  id: string
  title: string
  slug: string
  description: string
  estimated_minutes: number
  display_order: number
  status: 'active' | 'inactive'
}

export interface Question {
  id: string
  question_set_id: string
  statement_text: string
  display_order: number
  status: 'active' | 'inactive'
}

export interface ResponseRow {
  id: string
  review_id: string
  organisation_id: string
  user_id: string
  question_set_id: string
  question_id: string
  score: number // 0-10
  submitted_in_final_state: boolean
}

export interface SetSubmission {
  id: string
  review_id: string
  organisation_id: string
  user_id: string
  question_set_id: string
  status: 'not_started' | 'in_progress' | 'submitted'
  last_saved_at?: string
  submitted_at?: string
}

export interface Comment {
  id: string
  review_id: string
  organisation_id: string
  user_id: string
  question_set_id: string
  comment_text: string
  created_at: string
}

export interface Invitation {
  id: string
  organisation_id: string
  email: string
  role: Exclude<Role, 'dsc_superadmin'>
  status: 'pending' | 'accepted' | 'expired' | 'cancelled'
  created_at: string
}

export interface DataState {
  profiles: Profile[]
  organisations: Organisation[]
  memberships: Membership[]
  reviews: Review[]
  questionSets: QuestionSet[]
  questions: Question[]
  responses: ResponseRow[]
  submissions: SetSubmission[]
  comments: Comment[]
  invitations: Invitation[]
}

export const PRIVACY_THRESHOLD = 5
