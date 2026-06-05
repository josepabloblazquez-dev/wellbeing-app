# Data access and privacy (governance note)

This sets out who can see what in The Wellbeing App, what each role cannot see, and how it is communicated to participants. The Wellbeing App is a DSC product.

## Who sees what

### Standard user (staff, volunteer, trustee)
Can see: their own answers while a set is open, their own progress and completion, and the privacy messaging. After final submission their answers are locked.
Cannot see: anyone else's answers, any dashboard, aggregated results, reports, exports, or the list of other people.

### Organisation admin
Can see: aggregate results for their organisation (averages, highs, lows, ranges, trend, benchmark), but only once at least five people have completed a review; completion status per person (who has and has not completed); the people list, reviews and invitations they manage.
Cannot see: any individual's answers, any comment attributed to a person, or any detail at all below the five-response threshold. This is enforced in the database: there is no policy that lets an org admin read the responses table, so it holds even against direct API access, not just in the screen.

### DSC superadmin (platform operator)
Can manage all organisations, users, reviews and the question library across the platform, and can access full response datasets, including individual responses, for internal benchmarking and sector research. Bypasses the five-response threshold.

## Decision (2026-06-05)

DSC retains access to individual responses for internal benchmarking. This is intentional and stays in the data model.

Two consequences for how it is communicated:

1. The benchmarking use is internal. It is not surfaced in the participant-facing FAQ.
2. Participant messaging is scoped honestly to the organisation. The app no longer claims that "no one, including DSC" can see answers. It says, accurately, that no one **at your organisation** (manager or admin) can see how you personally answered, and that results are shown anonymised and combined. This wording is now in the FAQ, the public home page, the help page, the registration step and the answering screen.

### One thing worth keeping in view (not a blocker)
Processing identifiable individual wellbeing responses for benchmarking is a real use of personal data. Even though it does not belong in the FAQ, under UK GDPR it normally needs a lawful basis and should be disclosed somewhere participants can find it, typically the privacy policy, not hidden entirely. Best practice is also to benchmark from anonymised or pseudonymised data where possible, so the sector research does not depend on reading named individual rows. I am not a lawyer; worth a quick check with whoever owns data protection at DSC before external testing.

## Communicating before external testing

1. The in-app wording is now scoped to the organisation and to anonymity (done).
2. Show a short "who sees what" line at registration and in the invitation email: your organisation only ever sees combined, anonymised results; results stay hidden until five people respond.
3. Make sure DSC's benchmarking use is covered in the privacy policy (the place for it, not the FAQ).
4. Note data residency (UK / EU region) and UK GDPR handling.

## Quick reference

| Can see | Standard user | Org admin | DSC superadmin |
| --- | --- | --- | --- |
| Own answers | Yes | n/a | n/a |
| Other individuals' answers | No | No | Yes (benchmarking, internal) |
| Aggregate results (5+ responses) | No | Yes | Yes |
| Aggregate results (below 5) | No | No | Threshold bypassed |
| Who has completed | No | Yes | Yes |
| Manage org / reviews / people | No | Yes (own org) | Yes (all orgs) |
| Manage question library | No | No | Yes |

Note: the `schema.sql` superadmin access already matches this decision (superadmin can read responses; org admins cannot). No schema change needed.
