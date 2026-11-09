# Evenbetters Academy – Database Schema Plan

PostgreSQL via Supabase. Migrations live in `supabase/migrations/` (implemented from Phase 2).

## Design rules

- UUID primary keys (`gen_random_uuid()`)
- `created_at` / `updated_at` on all mutable tables
- Foreign keys with explicit `ON DELETE` policies
- Indexes on foreign keys, slugs, and common filters
- Row Level Security enabled on all user-facing tables
- No business data stored only in frontend arrays

## Core tables

| Table | Purpose |
|-------|---------|
| `profiles` | User profile linked to `auth.users` |
| `roles` | System role definitions |
| `user_roles` | User ↔ role mapping |
| `organisations` | Corporate customers |
| `organisation_members` | Company employees |
| `instructor_profiles` | Trainer applications and profiles |
| `categories` | Course categories |
| `courses` | Course catalogue records |
| `course_sections` | Chapters within a course |
| `lessons` | Individual lessons |
| `lesson_videos` | Mux video metadata (no public URLs) |
| `lesson_resources` | Downloadable files |
| `course_enrolments` | Student access grants |
| `lesson_progress` | Watch position and completion |
| `quizzes` | Assessment definitions |
| `questions` | Question bank items |
| `quiz_attempts` | Student attempt sessions |
| `quiz_answers` | Submitted answers |
| `certificates` | Issued completion certificates |
| `certificate_verifications` | Public verification audit |
| `pricing_plans` | Free / Essential / Pro / Business |
| `subscriptions` | User or org subscriptions |
| `orders` | One-time course purchases |
| `payments` | Payment transactions |
| `invoices` | VAT-aware invoices |
| `coupons` | Discount codes |
| `reviews` | Course ratings |
| `announcements` | Platform notifications |
| `support_tickets` | Customer support |
| `audit_logs` | Privileged admin actions |

## Key relationships

```
profiles ──< course_enrolments >── courses
courses ──< course_sections ──< lessons ──< lesson_videos
lessons ──< lesson_progress (per user)
courses ──< quizzes ──< questions
profiles ──< quiz_attempts ──< quiz_answers
course_enrolments + completion rules ──> certificates
pricing_plans ──< subscriptions
profiles/organisations ──< orders ──< payments
```

## Roles (seed)

1. `super_admin`
2. `admin`
3. `instructor`
4. `student`
5. `corporate_admin`
6. `corporate_employee`
7. `support_agent`

## RLS outline

- Students: own profile, enrolments, progress, certificates, invoices only
- Instructors: assigned courses and related student learning data only
- Corporate admins: members of their organisation only
- Admins: broader platform access via role checks + service policies
- Service role: server-side webhooks and privileged jobs only

## Phase 2 first migration scope

1. `profiles`, `roles`, `user_roles`
2. Trigger: create profile on `auth.users` insert
3. Basic RLS for profiles
4. Seed roles

Full course/payment schema lands across Phases 3–5.
