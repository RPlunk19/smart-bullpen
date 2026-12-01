# Smart Bullpen — Master Development Tracker
Updated 2026-12-01 | Development milestone 0.33.8 (Robot Ring cinematic scoring submitted; field review pending).
This file is the canonical project tracker. At each project discussion or build, consult it, reconcile changes, add new issues/decisions, record PR and validation evidence, and distinguish implemented from field-verified. Do not advance versions merely because a feature has been coded. No real athlete names, birthdays, wellness records or credentials in GitHub.

## Immediate objective
December 2026: home alpha using daily/weekly plans for the owner's sons. January 2027: youth team practice pilot; optional limited remote home programming only if security/privacy and end-to-end testing gates pass. January is a target, not a delivery promise. If not ready, continue supervised local practice; no public or unsecured youth data collection.

## Roadmap (revised priorities)
| Milestone | Target | Status | Exit gate |
|---|---|---|---|
| 0.32.x local stabilization | Dec 2026 | In progress | Repeat full coach-to-athlete workflow; zero critical data loss/safety bugs; verify throwing totals and prescribed vs actual workload |
| 0.40.0 remote architecture spike | Dec 2026 | Planned | Synthetic data only; schema, migration, threat model, privacy review, cost estimate, server-side access design |
| 0.40–0.50 pilot accounts | Dec–Jan | Planned | Parent-managed invitations, authenticated coach/parent, scoped athlete access, consent and revocation, deletion/export, isolated team data |
| 0.60 pilot remote assignments | Jan 2027 stretch | Planned | Coach assigns/edits, athlete opens at home, results sync once, coach sees completion, network failure/retry tested; approved pilot only |
| 0.33.x Exercise Studio | After stabilization / remote pilot priority | Deferred | Local custom videos, exercise CRUD, routines, equipment, warm-up throw counts, backup |
| 0.34.x consolidation | After initial pilot | Planned | Consistent UX, verified game stats and rules, question bank and exercise review, regression suite |
| 0.40–0.60 production backend | 2027 | Planned | Hardened migration/accounts/roles/team invitations and remote programming |
| 0.70.x reliability/security | 2027 | Planned | Offline queue, conflict resolution, penetration/privacy review, recovery/deletion |
| 0.80.x commercial preparation | 2027 | Planned | Name/trademark, legal review, subscription, distribution, support |
| 0.90.x external beta | 2027 | Planned | Independent coaches, retention, usability, paid pilot |
| 0.99.x release candidate / 1.0 | Late 2027 planning scenario | Planned | No launch blockers; verified billing, privacy, reliability and customer demand |
Version ranges are provisional; choose monotonically increasing actual release numbers. Remote pilot may be labeled 0.32.x experimental or 0.40.x and Exercise Studio renumbered later rather than release backward.

## January minimum viable scope
Must: private invite-only team; parent/guardian-managed youth access and consent as applicable; authenticated coach access; server-side scoped reads/writes; schedule today's and future plans; athlete sees assignment and performs supported games; actual completed session and counts saved idempotently; coach sees completion and recorded results; retries and offline loss prevention; remove access/delete/export; no public profiles, video uploads, social features, billing, or unnecessary personal data. Start with synthetic/adult accounts before any youth data. Legal/security approval and parent onboarding before pilot.
Nice to have: simple weekly completion summary. Defer: all-game analytics, remote velocity integrations, community videos, full offline sync, notifications, subscription. Offline session preservation is still a pilot requirement even if full sync is deferred.

## Beta test register
All entries pending field verification unless explicitly noted. Prior automated checks are not field passes.
| ID | Area | Acceptance test | Priority | Status |
|---|---|---|---|---|
| T01 | Profile | Create with blank birthday, age 6, age 0, adult; edit/save; correct athlete | P1 | Retest |
| T02 | Daily check-in | Routine check-in once, no coach sign-off, concern discussion prompt, no cooldown check-in | P0 | Retest |
| T03 | Warm-up | Full and shortened completion; save; launch exact assigned game; no repeat prompt | P0 | Retest |
| T04 | Training | Every supported assigned game respects intended settings; save exactly once | P0 | Pending |
| T05 | Cooldown | Finish/save, return with checklist correct | P1 | Retest |
| T06 | Recovery/rest | No inappropriate throwing, Pitching IQ rest credits, no unnecessary prompts | P0 | Pending |
| T07 | Arcade | Crate, Robot, Sniper, At-Bats, Velocity, Disc, Baseball IQ; unconfigured profile access | P1 | Pending |
| T08 | Coach programming | Individual, team, recurring, shared race; edit/cancel and future game conflict | P0 | Pending |
| T09 | Workload | Actual app/external/warm-up counts, no double count, official vs practice | P0 | Pending |
| T10 | Rest rules | Verify age/sanctioning-body rules from authoritative sources; boundaries | P0 | Pending |
| T11 | ACWR | Independently calculate 7/28-day actual and prospective; missing history; threshold override | P0 | Retest |
| T12 | Data | Backup/restore on iPhone/iPad, exact roster/history, quota and interruption | P0 | Pending |
| T13 | UI | Portrait/landscape, readable exercise graphics, timers, accessibility | P1 | Retest |
| T14 | Analytics | Command/velocity/at-bat/IQ totals, filters, leaderboards, progress | P1 | Pending |
| T15 | Remote | Synthetic coach/parent/athlete A/B cross-device and cross-team isolation | P0 | Not started |
| T16 | Remote | Invite/revoke, consent, deletion, retry, duplicates, stale assignment, unauthorized request | P0 | Not started |
| T17 | Remote | End-to-end home assignment and coach sees result; no unapproved data collection | P0 | Not started |

| T18 | Coach attention | Dashboard count matches filter; scheduled rest alone is not an alert; visible reasons and direct corrective links; record review clears only new-record flags | P1 | Retest |

| T19 | Assignment adherence | Tagged saved assignment, completed/partial/unverified/overdue, coach reschedule or excuse; no automatic repeat | P0 | Retest |
| T20 | Game pitching rest | Coach prescription advisory, official game eligibility retained, pain and daily ceilings still enforced | P0 | Retest |

| T21 | Arcade entry | Outstanding assignment prompts once per athlete/day/assignment per browser session; yes routes to Training; no allows Arcade; saved Arcade throws count without completing assignment | P1 | Retest |

| T22 | Coach calendar navigation | Upcoming date opens roster day table; team/unassigned scope preserved; active athlete irrelevant; explicit athlete links and edit actions work | P1 | Retest |

| T23 | Local persistence and device transfer | Five local field checks passed; cross-device export/import retention pending | P0 | 5/6 passed |

| T24 | Throw accounting | 30 ceiling; 3 + 4 + 15 across levels/games = 22 recorded, 8 remaining; checkpoints survive navigation; finalization idempotent; correction does not erase physical count | P0 | Retest |
| T25 | Session navigation | Early level completion carries unused allowance; confirm exit from all physical games; test Safari Back/close, multiplayer, tournaments and save failures | P0 | Retest |

| T26 | Clubhouse | Three views, inline profile persistence and restrictions, player switching, saved achievements, streak including rest/IQ, sticky drip preview and equip | P1 | Field retest |

| T27 | Training checklist and quiz | Foundations 60-second timer; save/reopen review; legacy scoring; training vs rest/recovery checklist; check-in outside throws; 7/30-day calendar | P1 | Field retest |

| T28 | Daily coach results | Scoped completion count matches roster; assigned vs unassigned/provisional; rest quiz confirmation and recovery; per-date command heat map and pitch filter; individual measured/unmeasured velocity; quiz responses and older missing choices | P1 | Field retest |

| T29 | Seven-day throwing trends | Individual daily lines match workload totals; team scope; expand/close; select one/multiple/all/none; confirmed zero vs missing data; retain filters within scope; numerical table | P1 | Field retest |

| T30 | Seven-day ACWR trends | Seven historical uncoupled ratios match workload baseline for each athlete; 41-day input history; missing confirmation or zero chronic baseline yields gap; red/green reference shading; expand/filter independently; original throwing chart unchanged | P1 | Field retest |

| T31 | Exercise avatar | Existing rig, player appearance, supported motion, camera angle, pause/reduced motion, fallback, routine timing and completion, iPad WebGL and exercise technique | P1 | Field retest |

| T32 | Exercise motion refinement | Jog vs knee hug, jack flight/landing, trunk rotation, overhead swings; all 17 warm-up and 26 recovery entries and equipment substitutions map to authored clips; actual pose, contact, equipment and iPad frame rate review | P1 | Field retest |

| T33 | Shuffle and reverse lunge | Alternating planted feet and step cadence; reverse step before descent; forward knee bend, rear knee near floor, full comfortable trunk twist, rise before return; both sides | P1 | Field retest |

| T34 | Exercise facility visuals | Turf, indoor walls/netting, camera rotation, full body and floor framing, soft contact shadow, performance on iPad/iPhone, fallback and unchanged gameplay scenes | P2 | Field retest |

| T35 | Robot Ring scoring cinema | Compact health, shield and combo bars near target; automatic exchange overlay; attack/counter timing; skip and reduced motion; knockout and duel; checkpoint before playback; focus and throw count | P1 | Field retest |

## Known issues / risk backlog
| ID | Issue | Priority | Status | Evidence / next action |
|---|---|---|---|---|
| B01 | Repeated coach review / check-in friction | P1 | Fix submitted; retest | PR 78,79; run full home workflow |
| B02 | Warm-up completion and direct launch | P0 | Fix submitted; retest | PR 79; verify stored completion and correct game |
| B03 | Prescription advisories too late | P0 | Fix submitted; retest | PR 80,81; verify all editor paths and future warnings |
| B04 | Exercise diagrams unclear | P1 | Partial improvement; retest | PR 82; athlete comprehension and technique review |
| B05 | Minimum age / missing birthday | P1 | Fix submitted; retest | PR 83; both creation paths and edits |
| B06 | Warm-up throws manually reported; missed/double counts | P0 | Open | Verify actual vs prescribed, design explicit counting before remote pilot |
| B07 | Local data loss / concurrent devices | P0 | Open risk | PR 77 backup; no sync; test restoration |
| B08 | ACWR and sanctioning rules not independently audited | P0 | Open | Verify boundaries and missing history; advisory not injury prediction |
| B09 | Local coach toggle is not authorization | P0 | Remote blocker | Server-side role and tenant checks, parent consent |
| B10 | Game-specific analytics and exact launch behavior | P1 | Open risk | Cross-game regression and real device tests |

| B11 | Coach attention count/filter mismatch; planned rest looks like an error; causes hidden | P1 | Fix submitted; retest | Home alpha 2026-11-29; 0.32.3, test T18 |

| B12 | Missed assignments not surfaced; exact completion tracking incomplete | P0 | Partial fix submitted | 0.32.4; live testing, assignment revision and in-progress persistence outstanding |

| B13 | Upcoming coach calendar defaults to active athlete instead of roster | P1 | Fix submitted | 0.32.5; T22; home alpha report 2026-11-29 |

| B14 | Roster disappears after reopening | P0 | Resolved in tested normal-browsing environment | Private Browsing probable cause; five local persistence checks passed; second-device transfer pending |

| B15 | Early level completion resets budget; accidental exit loses progress and throws; daily totals inaccurate | P0 | Partial fix submitted | 0.32.7 T24/T25; full game state resume, live game tests and tournament-specific reconciliation outstanding |

## Deferred feature backlog
- Custom exercise library: private local IndexedDB uploads, metadata, routine builder, assigned warm-up/cooldown/recovery, video transfer. Prioritize later; no new exercise project during stabilization.
- Community contributions: adult demonstrators initially, separate opt-in licensing, consent/likeness rights, moderation, removal, commercial-use terms and attorney review.
- Optional AI video replacement, radar/Rapsodo, camera command, mechanics analysis, expanded organization routines after core release.
- Override audit trail, individualized workload advisories, question-bank editorial review, improved 3D exercise demos.

## Recent version history
| Version | PR | Change | Verification |
|---|---|---|---|
| 0.31.6 | 77 | Local device backup/transfer | Automated checks reported; field pending |
| 0.31.7 | 78 | Routine check-in unlock; concern discussion | Automated checks reported; field pending |
| 0.31.8 | 79 | Warm-up save and launch; cooldown prompts | Automated checks reported; field pending |
| 0.31.9 | 80 | Prospective prescription review | Automated checks reported; field pending |
| 0.32.0 | 81 | Live prospective ACWR | Automated checks reported; field pending |
| 0.32.1 | 82 | Exercise graphics and equipment | Automated checks reported; field pending |
| 0.32.2 | 83 | Optional birthday, no minimum profile age | Automated checks reported; field pending |

| 0.32.3 | This PR | Actionable coach attention queue, consistent categories and direct links | Eight automated checks passed; field pending |

| 0.32.4 | This PR | Assignment adherence, limited reschedule and game-rest advisory | Ten adherence engine checks and eight Arcade integration/static checks passed; field pending |

| 0.32.5 | This PR | Scoped daily roster calendar independent of active player | Nine static checks passed; field pending |

| 0.32.6 | This PR | Automatic local recovery mirror and import integration | Eight mocked storage/round-trip checks passed; actual Safari reopen pending |

| 0.32.7 | This PR | Provisional throw checkpoints, finalization, level carryover and exit warnings | Ten mocked accounting checks passed; live game verification pending |

| 0.32.9 | This PR | Three-view Clubhouse, inline profile, achievement summaries and home streak | Eleven static/engine checks passed; browser testing pending |

| 0.33.0 | This PR | Simplified daily training checklist, 30-day plan, 60-second Foundations Pitching IQ and answer review | Fourteen static/engine checks passed; iPad field testing pending |

| 0.33.1 | This PR | Daily completion tile, roster result summaries and athlete/date detail | Twelve static/engine checks passed; live browser pending |

| 0.33.2 | This PR | Individual 7-day workload lines, expanded chart and athlete filters | Twelve static/engine checks passed; browser pending |

| 0.33.3 | This PR | Individual seven-day ACWR chart, reference bands, expanded athlete filters | Fourteen static/engine checks passed; browser pending |

| 0.33.4 | This PR | Initial articulated avatar demonstrations; seven warm-up and eight recovery routine entries supported, including cool-down mode; remaining movements retain classic guide | Eleven static/engine checks passed; actual 3D rendering and technique pending |

| 0.33.5 | This PR | Revised jog, high knees, jacks, trunk rotation, arm swings; expanded procedural avatar motion library and visual props | Twelve static/engine checks passed; real rig rendering and technique unverified |

| 0.33.6 | This PR | Phased shuffle foot placement and reverse lunge knee IK, slower lunge cadence and matching rotation | Eleven timeline/static checks passed; live rig/contact review pending |

| 0.33.7 | This PR | Shared indoor turf training facility for exercise avatar, static netting and equipment, procedural texture and soft ground shadow | Eleven mocked scene/static checks passed; real rendering and frame rate pending |

| 0.33.8 | This PR | Compact Robot Ring scoring console and auto-opening battle exchange dialog, synchronized HP and skip | Fourteen static/timing checks passed; live browser and throw accounting retest pending |

## Testing log template (append new rows)
| Date | Test ID | Build / PR | Device/browser | Scenario (anonymous) | Expected | Actual | Pass/fail | Issue ID | Retest build |
|---|---|---|---|---|---|---|---|---|---|

| 2026-11-29 | T18 | 0.32.2 reported | iPhone | Scheduled rest plus missing age | One actionable athlete | Two in Needs Attention, one Needs Review | Fail | B11 | 0.32.3 |

## Decision log
- 2026-12-01: User accepted exercise facility for now and requested Robot Ring scoring and animation layout refinement. Move health and combo into scoring console, auto-open existing animation per recorded pitch, show synchronized modal HP, allow skip and automatic return; graphics off/reduced motion skip overlay. Preserve combat engine and checkpoint/finalization logic. Solo counter is virtual; local duel waits for next human throw. Live iPad and accounting regression pending.
- 2026-12-01: Implement shared indoor baseball facility for warm-up, cooldown and recovery. Procedural turf, perimeter markings, padded walls, cage netting, overhead structure and distant equipment; low-poly static geometry, local generated textures, soft shadow without shadow maps. Preserve original exercise camera framing, motion, routine timing and safety logic. No gameplay/Clubhouse backdrop change. Real-device visual and performance review pending.
- 2026-12-01: Field feedback identified unsynchronized shuffle translation and incorrect reverse lunge knee direction. Use foot targets and pelvis timing with forward knee pole; separate step-back, descent/rotation, ascent and return; match standing trunk rotation amplitude. Approximate IK, not verified floor contact or exact joint angles. Other exercises and workout timing unchanged.
- 2026-12-01: User reviewed first avatar rollout and requested distinct quicker jog, knee hug, actual jump, larger twist and overhead arm swing plus remaining exercises. Author first-pass procedural clips for all current routine entries and equipment substitutions, retain original diagrams on renderer failure. Contact correction is approximate, not full-body inverse kinematics or motion capture; review grounding, hand reach, floor posture, props, handedness and camera on device before accepting movement quality. Timing and workload logic unchanged.
- 2026-12-01: User requested reuse of customized rigged avatar for warm-up, cool-down and recovery. Initial rollout deliberately covers simple standing motions; floor, contact-sensitive, throwing and equipment demonstrations retain existing classic guide until individually authored and visually verified. Existing routines, timing, throwing safeguards, cues and completion logic unchanged. Full exercise animation coverage and live technique review remain outstanding; broader custom exercise studio deferred.
- 2026-11-30: Add ACWR graph using shared throwing trend renderer and matching athlete colors. Fixed descriptive bands below 0.8 and above 1.3 red, inclusive 0.8–1.3 green; independent filters; historical 35-day confirmation for each point, no interpolation or missing-data assumptions. No change to individualized review reference, workload formula or safety restrictions.
- 2026-11-30: Replace team aggregate seven-day bars with individual daily known-throw lines; overview always shows entire selected roster, expanded chart supports athlete selection and numerical totals. Plot positive known counts even if unconfirmed (hollow marker); confirmed zero is plotted, unknown zero is a gap. No change to workload accounting or safety rules.
- 2026-11-30: Coach daily results share one completion calculation: count unique athletes with all eligible assigned training/rest/recovery completed; exclude excused/rescheduled, game/away and unassigned from denominator; arcade-only activity does not complete assigned training. Results include all same-day saved sessions, including labeled provisional records, not just assigned activities. Historical missing detail remains unavailable. No cloud or authentication change.
- 2026-11-30: User confirmed 0.32.9 merged; field feedback on younger athlete's quiz and Training Center. 0.33.0 uses 60 seconds for Foundations skill or level 1 Pitching IQ; other Pitching IQ and Baseball IQ keep 30 seconds. Persist selected answer and timer limit, explain using existing question bank; older wrong choices cannot be reconstructed. Training checklist leads, nonthrow days use appropriate activity, seven-day plan and 30-day future schedule retain game reporting. Existing restrictions and rest-credit confirmation retained. Correct duplicate T24 identifier for Clubhouse to T26. Exercise Studio remains deferred; this is stabilization, not scope expansion.
- 2026-11-30: User reported five local persistence passes; second-device transfer pending. Clubhouse usability redesign preserves existing local player data, cosmetic body controls and restrictions; use existing development streak plus completed Baseball IQ rounds. Historical high scores limited to available saved records. No new cloud accounts.
- 2026-11-30: B14/T23 failed in both Safari and installed home-screen shortcut. 0.32.8 removes unconditional startup roster write, checks recovery before mirroring a pristine default, adds save verification and non-personal storage diagnostics. Root cause and deployed build still unverified; release blocker remains until field pass.
- 2026-11-29: Physical throws are recorded before accepting game results. Corrections retain physical count; final records replace checkpoints. Unused session budget carried forward for level-based games, subject to game limits and daily ceiling. No requirement to exhaust ceiling. Full interrupted game resume and reliable browser-back handling remain open; tournament path retains existing checkpoints.
- 2026-11-29: Local automatic save remains primary; IndexedDB recovery mirror and browser persistence request added. File export remains optional. Browser privacy mode, separate browser storage contexts, clearing site data and eviction of both stores cannot be fixed by local redundancy. Actual cause of reported reset unconfirmed; no claim of recovery for already lost records.
- 2026-11-29: Coach calendar navigation defaults to roster scope, never active athlete; explicit player links remain individual. Upcoming day opens daily roster assignments; weekly calendar remains available.
- 2026-11-29: Optional Arcade entry reminder for unfinished daily training; no repeat within same browser session for same athlete/day/assignment. Saved Arcade sessions count toward shared daily workload and analytics, not assignment completion. Existing ceiling/rest/pain safeguards remain; abandoned unsaved sessions still require outside-throw logging.
- 2026-11-29: Recorded game pitching rest is a coach advisory for non-game training, not blanket clearance. Maintain official game eligibility display, acute symptoms and actual daily ceiling safeguards. Confirm governing rules before treating any throwing as permitted. Missed sessions require coach approval; simple move to today and shift discretionary rest to free tomorrow, complex conflicts/manual review. No automatic extra pitches.
- 2026-11-29: Major-feature freeze for stabilization; December home alpha and January practice pilot. Remote January goal is conditional; prioritize secure minimal vertical slice over Exercise Studio.
- Coach-side prospective workload review, athlete-side minimal friction; preserve real new pain/rest restrictions and enforce coach plan ceilings. ACWR advisory descriptive, not safety clearance.
- All planning estimates provisional; no real youth data in tracker or repository. Update this tracker at each discussion or PR; record field evidence separately from automated checks.
