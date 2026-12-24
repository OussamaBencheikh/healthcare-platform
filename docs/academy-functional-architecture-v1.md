# CareLink Santé — Academy Functional Architecture V1

**Status:** Planning specification, updated with V1 security and quality decisions  
**Scope:** Academy only  
**Initial audience:** Aide-soignant learners in Morocco  
**Languages:** French (primary), Arabic (secondary); German is out of scope for V1  
**Planned technology:** Next.js, TypeScript, PostgreSQL and Prisma  
**Implementation status:** No database, authentication, API or Academy feature is implemented by this document.

## 1. Purpose and boundaries

Academy is a learning platform for Aide-soignant education. It combines public educational content with registered-student features for personal progress and results.

This specification defines the proposed product behavior, roles, content lifecycle, privacy boundaries, and conceptual data domains needed before implementation. It does not define a final database schema, API contract, curriculum, legal interpretation, or visual design.

Academy content is educational. It must not be used to diagnose an individual, prescribe treatment, or replace a qualified healthcare professional. Community answers are user-generated and are not medically validated by virtue of being selected as a Best Answer.

HomeCare is outside this document's scope. Aide-soignant and Infirmier diplômé remain separate professional categories; this Academy is initially for Aide-soignant education only.

## 2. Access model

Academy uses the Hybrid Access model.

### Public visitors

- Can read lessons and educational resources explicitly published for public access.
- Do not need an account to read public lessons or publicly available Academy Community posts.
- Cannot take QCM or evaluations, save personal progress, or access personal results.
- Cannot create, answer, comment on, react to, or report Community publications.

### Registered students

- Can read published public lessons and public Community posts.
- Only users whose primary role is `STUDENT` may take QCM/evaluations; they must be authenticated.
- TEACHER, CONTRIBUTOR and ADMIN accounts cannot take QCM as students in V1.
- Must be authenticated to create or interact with Community publications.
- Can save and view their own progress, attempts and results.
- Can participate in Academy Community as a registered user.

### Access and privacy rules

- Publishing a lesson for public access makes it readable without an account; it does not make student records public.
- Evaluation attempts, submitted answers, personal results and learning progress are private to the student.
- Students can view only their own progress and results.
- Teachers do not receive access to individual student results by virtue of their role.
- Admin access to an individual student's progress or results is not unrestricted; it is allowed only for a documented, legitimate operational need, is limited to the required records, and must be audited.
- Hiding a link or interface control is not authorization. The server must check identity, role, ownership and permission for every protected operation.

QCM and evaluations require authentication in V1. Public reading of lessons and Community posts remains available without an account. No paid, cohort-only, or invite-only access level is introduced by this specification.

### V1 business model and future monetization

- Academy V1 is completely free.
- V1 has no paid subscriptions, paid lessons, paid QCM or payment functionality.
- Do not design, implement or activate payment flows in V1.
- Future monetization remains possible, but any paid functionality requires a separate product, privacy, consumer-protection and legal review before it is considered.
- A future monetization decision does not change the free V1 access rules.

## 3. Roles and authority

There are exactly four roles in V1:

1. `STUDENT`
2. `TEACHER`
3. `CONTRIBUTOR`
4. `ADMIN`

Each user has exactly one primary role in V1. A single account cannot hold multiple roles simultaneously. An authorized Admin may change another user's role through a controlled process; no user, including an Admin, may change their own role through registration, profile editing, Community content, or client requests. Role and permission checks are always enforced server-side.

### Role-permission matrix

| Capability | STUDENT | TEACHER | CONTRIBUTOR | ADMIN |
|---|---|---|---|---|
| Read published public lessons | Yes | Yes | Yes | Yes |
| Take QCM / create attempts | Yes | No in V1 | No in V1 | No in V1 |
| Prepare educational content | No | Yes | Propose or prepare contributions | Yes |
| Edit own submitted content | No | Yes, by creating a new draft revision; the submitted review snapshot remains immutable | Yes, by creating a new draft revision; the submitted review snapshot remains immutable | Yes, subject to independent review when Admin-authored |
| Submit content for approval | No | Yes | Yes | Yes, but cannot approve own submission |
| Approve or reject content | No | No | No | Yes, except own-authored content |
| Publish or unpublish content | No | No | No | Yes, only after required independent approval |
| Manage user accounts | No | No | No | Yes, for legitimate administrative purposes |
| Assign or change roles | No | No | No | Yes, through a controlled, audited process |
| Moderate Community | No | No | No | Yes |
| Save and view personal learning progress and results | Own records only | No in V1 | No in V1 | No in V1 |
| View another user's progress/results | No | No | No | Limited, justified, read-only access where operationally necessary; reason and access are audited |
| Manage own permitted profile | Yes | Yes | Yes | Yes |
| Access administrative audit records | No | No | No | Yes, limited to legitimate administration; ordinary users cannot alter audit records |
| Participate in Academy Community | Yes | Yes | Yes | Yes |

The four-role model does not support a user holding Student and Teacher, Student and Contributor, or any other combination at the same time. If a person needs another role, an authorized Admin must change the single primary role; this change is recorded.

Sensitive permissions are not inferred from seniority. Admin's operational role does not grant unrestricted access to private profile fields, authentication secrets, student results, or records unrelated to the stated administrative purpose. Admin access to student records is exceptional, minimized, read-only where feasible, reasoned and audited. Teachers do not automatically see individual student results.

### Role assignment

- Public self-registration creates a pending student account only.
- Users cannot self-register as `TEACHER`, `CONTRIBUTOR`, or `ADMIN`. An authorized Admin must assign either the `TEACHER` or `CONTRIBUTOR` role and initiate that account's invitation.
- An authorized Admin assigns or changes another user's one primary role through a controlled process. An Admin cannot promote themselves or change their own role. Users cannot select privileged roles themselves.
- Admin accounts are provisioned only through the protected initial bootstrap and recovery requirements below; there is no public Admin registration.
- Every role change must be authorized, attributable, timestamped, reasoned where appropriate, and recorded in an audit history.
- Teacher and Contributor role assignment and invitation initiation must both be recorded in the audit log.
- A Teacher or Contributor invitation cannot create an Admin account or assign the `ADMIN` role.
- A Student invited to become a Teacher or Contributor must go through a controlled, explicit Admin-authorized role-change process. Do not silently change the existing role; preserve one primary role at all times. Whether the existing account is converted or a separate account is used remains open.
- Never disable, delete, demote or invalidate the last active Admin through ordinary account-management operations. Enforce this restriction on the server.
- A replacement Admin must be securely established, independently verified and active with MFA configured and verified before the previous last active Admin is removed or disabled.
- If no second Admin is available, use the documented protected recovery procedure; never expose a public endpoint for last-Admin recovery.
- Attempts to change, remove or invalidate the last active Admin must be rejected and audited.
- An Admin must not approve or publish their own submitted educational content. Admin-authored content requires review and approval by a different Admin.
- If no second Admin is available, Admin-authored content remains unpublished and pending independent review; there is no automatic approval or bypass.

### Initial Admin bootstrap and continuity

The initial Admin must never be created through public registration or a publicly accessible account-creation endpoint. Initial provisioning is a protected, one-time operational process and is a design requirement only; this document does not claim that it has been implemented.

The bootstrap process must:

- Require a secure, temporary, single-use authorization mechanism with a short expiry.
- Verify that no Admin account already exists before allowing creation. If an Admin already exists, bootstrap must fail safely and create no account.
- Be permanently disabled after the first Admin account is successfully created.
- Keep authorization secrets out of logs, URLs, source code, client-side code and ordinary application error messages.
- Use controlled operational custody and delivery for bootstrap credentials. Access must be restricted to authorized operators; credentials must not be shared or reused and must be revoked after use or expiry.
- Record bootstrap attempts and their outcome in the audit history without recording authorization secrets.
- Require the initial Admin to configure and enable MFA before any privileged Admin functionality is available.

Admin protection and recovery must be deny-by-default and must not rely on public registration, an unrestricted password-reset flow or automatic privilege escalation. A documented, verified authorization process outside ordinary public account creation is required for lost-account, lost-MFA and compromised-account recovery. Recovery must preserve an audit trail and must not delete or disable the last working Admin before a replacement is safely established and has enabled MFA.

Admin recovery must never use public registration. Ordinary student password recovery must never grant Admin privileges, initiate Admin recovery, or silently change any user's role. Admin recovery must use the protected operational procedure and require verified authorization. Before privileged access is restored, the authorized Admin's MFA must be configured or re-enrolled and successfully verified. Recovery must not automatically promote another user to Admin.

For a suspected or confirmed compromised Admin account, the protected response must restrict the affected account, revoke affected sessions and credentials where appropriate, and preserve relevant audit evidence. Before restoring access, verify the authorized account owner, require MFA verification or re-enrollment, and record the recovery actions. Do not expose passwords, recovery secrets, MFA secrets or temporary tokens in logs.

The continuity procedure must cover at least: initial Admin access loss, loss of the MFA method, suspected or confirmed Admin compromise, and the absence of a second active Admin. Recovery must preserve auditability and must not remove or disable the last working Admin before a replacement is safely established. Do not invent a final approval chain, independent verification method, secure communication channel, unreachable-owner procedure or emergency response sequence here; settle and review those operational details before production deployment.

### Teacher

- May prepare courses, modules, lessons and questions within permitted Academy workflows.
- May edit own permitted drafts and submissions.
- May submit work for Admin review.
- Cannot approve or publish Academy content.
- May participate in the community and manage their own profile.

### Contributor

- May propose educational content, resources, questions and learning materials.
- May edit own permitted drafts and submissions.
- May submit contributions for Admin review.
- Cannot approve or publish Academy content.
- May participate in the community and manage their own profile.

### Admin

- Manages user accounts and role assignments.
- Reviews submitted educational content.
- May approve, reject, or return content for correction, except for content authored by that same Admin.
- May publish approved content and unpublish previously published content after the required approval checks.
- Moderates community publications and reports.
- May manage user accounts and role assignments with a legitimate operational purpose.
- Does not receive unrestricted access to private user information.
- Admin actions must be auditable and must not silently overwrite content history.

## 4. Registration, verification and authentication

### Student registration

Registration is open to students and collects:

- Full name.
- Email address.
- Password.
- Password confirmation.

Password confirmation is checked during registration and is not stored. Student self-registration creates a pending Student account until email verification succeeds. Email verification is mandatory before activation and never grants any role other than `STUDENT`. Pending accounts must not gain authenticated Student privileges.

### Teacher and Contributor invitations

Teacher and Contributor accounts cannot be created through public self-registration. An authorized Admin must assign the intended role and initiate an invitation. The intended role is not active until the invitee completes the required activation steps; accepting an invitation or verifying an email address alone never grants a privileged role.

Invitation requirements:

- Use a secure, unpredictable, single-use token bound to the intended invitation and role.
- Give each token an expiry; the invitation expiration duration remains an open decision.
- Store tokens only in a securely protected form, never in plaintext, and never expose passwords or sensitive account information through a token.
- Resending an invitation invalidates the previous token. Rate-limit invitation creation and resend operations.
- Expired, invalid, used or superseded invitations must fail safely and must not activate an account or grant a role.
- Record invitation creation, resend, expiration and acceptance, as well as the Admin's role assignment, in the audit log.
- Never send passwords by email. The invitee must establish their own password through a secure activation flow, consistent with the existing password and session security requirements.
- An invitation must never create an `ADMIN` account or grant the `ADMIN` role.
- The account remains pending until the invitee accepts a valid invitation, verifies control of the invited email address, establishes a password and completes the Admin-authorized role assignment and other required activation steps.

If an existing Student is invited to become a Teacher or Contributor, the role transition must be explicitly authorized by an Admin and audited. Email verification or invitation acceptance alone must not silently change the existing role. Preserve exactly one primary role throughout. Whether the existing Student account can be converted or a separate account is required remains open.

### Email verification

- Student email verification is required before a self-registered Student account becomes active; it grants `STUDENT` only and cannot assign another role.
- For a Teacher or Contributor invitation, the invitee must verify control of the invited email address before account activation. Email verification alone never grants `TEACHER` or `CONTRIBUTOR` privileges; the role must already have been assigned through an authorized Admin action.
- Send a numerical verification code to the supplied email address.
- The code expires after 10 minutes.
- Codes are single-use.
- Store only a cryptographic digest or another securely protected representation of the code; never persist or log it in plain text.
- Rate-limit verification attempts and resend requests.
- Invalidate expired, used, replaced and otherwise revoked codes.
- Avoid public error messages that reveal whether an email address already has an account.
- Gmail and other standard email providers must be supported. Do not restrict registration to Gmail domains.
- Email delivery failure must be observable to the user in a safe, actionable way without exposing account-existence information.

### Login

Login uses email address and password. Authentication and session creation happen on the server. Authentication responses must not reveal whether the email address or password was the incorrect part.

### Password recovery

- User requests recovery using an email address.
- Public responses are generic and do not disclose whether the address is registered.
- Recovery uses a high-entropy, expiring, single-use reset link or code.
- The server stores only a protected token representation and invalidates it after use or expiry.
- A successful reset replaces the password hash and invalidates appropriate existing sessions.
- A recovery request must not change the account until the user completes the reset flow.

### Security expectations

- Use a modern, deliberately configured password-hashing algorithm.
- Keep authentication, authorization and password operations on the server.
- Use secure, HTTP-only, same-site session cookies over HTTPS in production.
- Apply rate limits to verification, resend, login and password recovery attempts.
- Protect state-changing requests against CSRF where applicable.
- Validate authorization on every protected server endpoint and Server Action.
- Support session expiration, logout and session revocation.
- Password changes and account recovery should invalidate relevant existing sessions.
- Email changes require verification of the new address before it becomes active.
- Admin accounts require multi-factor authentication.
- Admin MFA must be enabled before an Admin can use privileged functionality, including after bootstrap or recovery.
- Never store passwords, password hashes, verification codes, reset tokens or session secrets in browser `localStorage` or `sessionStorage`.
- Do not put credentials, verification codes or reset tokens in application logs, analytics events or error messages.
- Record important authentication and security events without logging passwords, MFA secrets, bootstrap authorization tokens or other authentication secrets.

### Account states

| State | Meaning | Permitted | Prohibited |
|---|---|---|---|
| `PENDING_VERIFICATION` | Student registration exists but email verification is incomplete | Complete email verification; request a rate-limited resend | Authenticated Academy actions, Community participation, QCM attempts, progress/results access |
| `PENDING_INVITATION` | A Teacher or Contributor invitation has been initiated but required activation steps are incomplete | Complete the valid invitation, verify control of the invited email address and establish a password through the secure activation flow | Protected role actions, Community participation, content submission or any privileged access before activation |
| `ACTIVE` | Account has completed required verification and is not suspended or disabled | Actions authorized for the account's single role | Any action outside that role's server-enforced permissions |
| `SUSPENDED` | Temporary restriction imposed through an authorized administrative process | Safe account-status notice and permitted appeal/recovery steps | Login to protected features, publishing, Community interaction, or other protected operations while suspension applies |
| `DISABLED` | Account is administratively disabled or closed | Safe status notice and any explicitly approved account-recovery or data-rights process | Authentication and all protected features |

State transitions must be authorized and audited. Suspension reason, duration/review date, appeal process and the exact behavior of sessions during suspension must be defined in the operational policy before implementation. Disabled accounts must not be reactivated through public self-service unless an approved recovery process explicitly permits it.

## 5. Profiles and privacy

Each user has a profile. All four roles can manage their own permitted profile fields.

### Common editable information

- Display name.
- Full name where appropriate.
- Profile picture.
- Biography.
- Email address, with verification of the new address before it becomes the verified login/contact address.
- Password, through an authenticated password-change flow.

### Role-specific profile information

- **Student:** educational level and learning interests.
- **Teacher:** professional specialty, self-declared qualifications and biography.
- **Contributor:** contribution areas and biography.
- **Admin:** basic account and administration-related information.

Self-declared qualifications are not verified credentials. No profile label or UI may imply verification unless an independently designed verification process exists and has actually completed.

### Public visibility

Users may choose which eligible fields are publicly visible, including display name, profile picture, biography, educational level or specialty, and other fields explicitly approved for public use. All eligible fields are private by default. Full name is not public by default and may be exposed only if a separate explicit field-visibility choice is approved.

Community participation does not override profile visibility. Public Community attribution must not expose a private email address, full name or any other field the user has not made public.

The following are private and are never exposed by public profile responses:

- Passwords and password hashes.
- Verification codes and recovery tokens.
- Session and authentication secrets.
- Private authentication metadata.
- Private email address, unless a separate explicit and safe sharing feature is designed and approved.

Privacy settings are enforced server-side in queries and response serialization. Frontend hiding alone is insufficient.

Changing profile data must never change a user's role or grant a permission.

## 6. Academy Community

Academy Community is a public community with registered-user participation.

### Reading and participation

- Anyone may read publicly available Community posts without an account.
- Authenticated users of all four roles may create educational posts, ask questions, answer questions, comment where permitted, react, and report inappropriate content.
- Users may edit or delete their own publications. Edits and deletions must preserve the moderation/audit history needed for safety and accountability.
- Publishing, reacting, commenting, reporting and answering require an authenticated registered user.

### Categories

Suggested initial categories:

- Anatomy.
- Hygiene and comfort.
- Pharmacology.
- Cardiovascular diseases.
- Patient transport.
- Hospital environment.
- Other Aide-soignant subjects.

Categories and tags should be maintainable without a code deployment if the Admin workflow needs that capability. The exact initial taxonomy and whether categories are hierarchical are open decisions.

### Questions and Best Answer

- A question may have answers and comments.
- The question author may select a Best Answer.
- Admin may remove or reset a Best Answer selection when necessary as part of moderation; the action and reason must be recorded.
- The Best Answer marker means only that the author selected it as helpful.
- It must not imply medical validation, professional review, or individualized clinical advice.
- Provide a way to report dangerous or misleading health information.
- Display a clear educational disclaimer in the Community.

### Search and filters

Community discovery may support categories, tags, text search, author and date filters, and question status. Search must not expose private profile fields or unpublished/moderated content.

### Safety and moderation

- Do not support patient-specific diagnosis or treatment advice.
- Do not collect patient records or enable private patient discussions.
- Never allow identifiable patient information in Community. Prohibit patient names, faces, contact details, medical documents and other identifying details.
- Do not allow users to publish patient-specific diagnosis or treatment advice.
- Community content is educational and user-generated; Admin moderation is not professional medical validation.
- Provide reporting for posts, questions, answers and comments.
- Admin can review reports and hide, remove, restore or otherwise moderate Community content according to a documented policy.
- Provide user-facing guidance to avoid sharing identifiable health information about themselves or others.
- Use the following report lifecycle: `PENDING`, `UNDER_REVIEW`, `ACTION_TAKEN`, and `DISMISSED`.
- Preserve a moderation history for important actions, including actor, affected publication, timestamp, action and reason where appropriate.
- Provide an appeal path for moderation decisions and a documented process for repeat abuse. Exact response targets, appeal reviewer assignment and escalation thresholds remain open operational decisions.
- Community timestamps and publication history must be preserved for moderation and accountability.

The Community must not become a channel for private patient discussions or the exchange of patient medical records. Safety guidance and reporting should be available near publication and reporting flows.

## 7. Educational content management and publishing

### Proposed content hierarchy

`Course → Module → Lesson`

Lessons may have translated text and associated resources. Evaluations may be associated with a course, module or lesson, depending on curriculum design.

### Editorial quality

- Educational content must record traceable sources relevant and credible for the subject.
- Content must receive qualified editorial review before publication.
- AI-generated or AI-assisted material must not be presented as officially verified unless it has received the required human review.
- Do not invent official Moroccan training modules, official recognition, or legal/professional requirements without evidence and qualified review.
- Clearly distinguish educational material from clinical instructions.
- Translations must preserve the meaning of the reviewed source version and must receive appropriate language/editorial review.

### Content lifecycle

The V1 lifecycle uses these distinct statuses:

- `DRAFT` — editable working content, not visible to students or visitors.
- `SUBMITTED` — author submitted it for review.
- `UNDER_REVIEW` — Admin is actively reviewing it.
- `CHANGES_REQUESTED` — Admin returned it with requested changes; the author may prepare a revised draft.
- `REJECTED` — Admin declined the submission; not public.
- `APPROVED` — Admin approved the current version; not yet public.
- `PUBLISHED` — Admin published the approved version for public access.
- `UNPUBLISHED` — Previously published content has been withdrawn from public access.

`APPROVED` and `PUBLISHED` are separate states. Approval alone never makes content public.

### Workflow

1. Teacher, Contributor or Admin creates a draft. An Admin-authored submission must be reviewed by a different Admin.
2. The author edits the draft and adds required translations/resources.
3. The author submits the content.
4. Admin reviews the immutable submitted version.
5. Admin approves, rejects, or returns it for correction with a reason.
6. If returned, the author creates a traceable revision and resubmits it.
7. An Admin other than the author reviews and approves Admin-authored content.
8. An authorized Admin publishes approved content.
9. Admin may later unpublish content, recording the reason and action history.

Only Admin may approve, reject, return for correction, publish or unpublish Academy content. Teachers and Contributors cannot publish directly. Admin approval is mandatory before public availability. No automatic approval, timeout-based publication, or permission bypass is allowed.

An Admin cannot approve their own submission. Content authored by an Admin requires approval by a different Admin. If a second Admin is unavailable, the content remains unpublished and pending independent review.

### Review history

Keep an immutable review and publication history containing at minimum:

- Content item and version.
- Submitter, reviewer, approver and publisher identifiers, as applicable.
- Submission, review, approval, rejection/return, publication and unpublication timestamps, as applicable.
- Status transitions.
- Reasons for rejection or requested corrections.
- Relevant version references.
- The approving Admin must differ from the content author.

Every significant edit to published content creates a new version. The current published version remains visible while the replacement is being reviewed. Only Admin can approve and publish the replacement. Preserve version and approval history. Admin may unpublish content when necessary.

French and Arabic publication statuses are independent. A French lesson may be published while its Arabic translation is being prepared, provided the interface clearly indicates Arabic is unavailable. Never substitute an unreviewed or unrelated translation. Each translation must identify its source version and its own review/publication state.

## 8. Learning and assessment behavior

### Public learning content

- Visitors and registered users of any role can open lessons marked published and public.
- Drafts, review submissions, rejected items and unpublished content are not visible publicly.
- French is the primary content language and Arabic the secondary content language.
- German is not supported in V1.
- French and Arabic publication statuses are independent.
- A French lesson may be published while its Arabic translation is being prepared, if the interface clearly indicates Arabic is unavailable.
- Never display an unreviewed translation or silently substitute another language.

### Learning progress

Only authenticated users whose primary role is `STUDENT` may save and view learning progress. Progress must be scoped to that student, course/module/lesson and relevant content version. TEACHER, CONTRIBUTOR and ADMIN cannot create student progress in V1. Other users cannot view a student's progress except for Admin's limited, justified and audited access described above.

Use these progress states:

- `NOT_STARTED`
- `IN_PROGRESS`
- `COMPLETED`

Completion rules must be defined per learning activity before that activity is implemented. The effect of content revisions on existing progress and whether students can reset/delete their own progress remain open decisions.

### QCM and evaluations

V1 behavior:

- Questions may have translated prompts.
- Answer options may have translated labels.
- Only an authenticated user whose primary role is `STUDENT` may take a QCM, create an attempt, submit answers, save progress or save results.
- Public visitors cannot take QCM. TEACHER, CONTRIBUTOR and ADMIN cannot take QCM as students in V1.
- Enforce this restriction on the server for every relevant page action, Server Action and API request. Direct or unauthorized requests must be rejected and must not create an attempt, save answers, calculate or expose results, or change progress.
- QCM access is free in V1; no payment or paid-access checks are part of the design.
- Each attempt is linked to the exact QCM version used.
- Preserve historical attempts if a QCM is later edited.
- Calculate scores on the server.
- Do not send correct answers or scoring keys to the browser or a public API before the student submits the attempt.
- After submission, show explanations and correct answers for practice QCMs.
- Allow students to retake practice QCMs and preserve each previous attempt.
- Students can view only their own results and attempt history.
- Teachers do not automatically access individual student results; no individual or aggregate result permission is granted by this document.
- An Admin's exceptional access to another student's records remains limited, justified, read-only where feasible and audited; it does not permit the Admin to take QCM as a student.
- Label practice evaluations as educational exercises.
- Never represent QCM results as a professional qualification, diploma or certification.

Question formats, official thresholds, high-stakes assessment rules and professional certification are not defined here. Do not invent official passing thresholds or certification claims.

## 9. Conceptual data domains

These are planning entities, not a Prisma schema or migration.

### Identity and access

- `User` — account identity, status and authentication reference.
- `RoleAssignment` — the user's single primary role, assignment actor, reason where appropriate and timestamps; enforce one current role per user.
- `AccountStateEvent` — account-state transitions and associated actor/reason.
- `Profile` — role-appropriate profile fields.
- `ProfileVisibility` — per-field public visibility choices, private by default.
- `EmailVerification` — protected code digest, expiry, attempt count, use/revocation state.
- `PasswordReset` — protected token digest, expiry, use/revocation state.
- `Session` — server-managed session state and lifecycle.
- `SecurityEvent` — important authentication/security events without secrets.

### Academy content

- `Course`
- `Module`
- `Lesson`
- `LessonTranslation`
- `LessonResource`
- `ContentVersion` — immutable authored version with source references and language-specific state.
- `ContentSubmission` or equivalent review-version record
- `ContentReviewEvent`
- `Evaluation`
- `AssessmentQuestion`
- `AssessmentQuestionTranslation`
- `AnswerOption`
- `OptionTranslation`

### Student learning

- `Enrollment` — only if the product decides to represent course enrollment separately from open access.
- `LessonProgress`
- `EvaluationVersion`
- `Attempt` — linked to the exact evaluation/QCM version and the authenticated student.
- `StudentAnswer`
- `AttemptResult` or a consistently derived result representation.

### Community

- `CommunityPublication` — shared representation for posts/questions when their business rules are the same.
- `CommunityQuestion` — only if question-specific rules such as answers or Best Answer cannot be represented cleanly as a publication type.
- `Answer`
- `Comment`
- `Reaction`
- `Category`
- `Tag`
- `PublicationTag`
- `BestAnswerSelection`
- `ContentReport` — includes `PENDING`, `UNDER_REVIEW`, `ACTION_TAKEN` and `DISMISSED` states.
- `ModerationAction`
- `Notification`
- `PublicationRevision`

### Relationship and data rules

- Use UUID identifiers and explicit foreign-key relationships in the eventual schema.
- Enforce exactly one primary role for each user in V1.
- Keep public lesson data separate from private student progress and results.
- Store translations as related language-specific content, not as duplicated user/account records.
- Keep role assignment separate from editable profile attributes.
- Tie each content submission/review event to a specific content version.
- Tie attempts and answers to the relevant evaluation/question versions so historical results remain interpretable.
- Preserve prior attempts and prior published content versions instead of overwriting history.
- Avoid duplicate post and question models unless their business rules genuinely differ.
- Define deletion, retention, anonymization and referential-integrity behavior before schema approval.
- Do not place patient records or HomeCare data in Academy entities.

## 10. Notifications

V1 notification events include:

- Replies to a user's Community post.
- Answers to a user's question.
- Admin decisions approving, rejecting or returning submitted educational content for correction.
- Important moderation decisions affecting the user's content.

Keep notification preferences extensible for future versions. Do not assume SMS or paid notification providers are available in V1. Delivery channels, user preferences and retention must be decided before implementation.

Notification content must not include passwords, verification secrets, reset tokens, private profile data or unnecessary sensitive information.

## 11. Authorization principles

- Deny by default.
- Validate the authenticated user, single primary role and permission on the server for every protected action, endpoint and Server Action.
- Enforce ownership for profile edits, learning progress, evaluation attempts and own community publications.
- Enforce content lifecycle permissions on the server.
- Enforce Admin-only role assignment and publication decisions on the server.
- Prevent an Admin from approving their own authored content. Require independent Admin approval before publication; do not add a bypass if no second Admin is available.
- Derive public profile output from explicit visibility settings.
- Never trust a client-supplied role, owner ID, publication status, score or moderation decision.
- Admin does not have unrestricted access to private user information. Administrative access must serve a legitimate operational need and be limited to the minimum data required.
- Admin access to an individual student's progress or results must be justified, read-only where feasible, and logged with a reason.
- Record role changes, account suspension/disablement, content review and publication, Community moderation, sensitive record access, and other important Admin actions.
- Audit records identify the actor, action, affected resource, timestamp and reason where appropriate. Ordinary users cannot create, alter or delete audit records.
- Keep audit logs minimal and avoid storing passwords, codes, tokens, full private content or unnecessary health-related details.
- Record, at minimum, initial Admin bootstrap attempts and outcomes; Admin role assignments and role changes; Teacher/Contributor invitation creation, resend, expiration and acceptance; recovery initiation and outcome; identity and authorization verification outcomes; MFA recovery or re-enrollment outcomes; session and credential revocation actions; attempts to modify, remove, disable, demote or invalidate the last active Admin; privileged Admin actions; and unauthorized QCM access attempts.
- Preserve relevant audit evidence during a compromised-Admin response. Keep audit records access-controlled and avoid logging passwords, recovery secrets, MFA secrets, temporary bootstrap/recovery tokens, session secrets or other authentication secrets.
- Enforce last-active-Admin protection on the server. A rejected request to alter or invalidate that account must not leave the platform without a working Admin.
- Keep bootstrap and Admin recovery procedures outside public registration and ordinary student password recovery. Require verified authorization, an auditable process and configured and verified MFA before restored Admin privileges are usable. Recovery must not automatically promote another user or silently change any user's role.
- Invitation audit events must identify the action and relevant invitation/account, actor, timestamp and outcome where appropriate, without recording invitation tokens, passwords or other authentication secrets.

## 12. Localization and content governance

- French is the primary interface and content language.
- Arabic is the secondary interface and content language.
- German is explicitly excluded from V1.
- Interface strings and educational translations should have distinct ownership and review workflows.
- French and Arabic publication states are independent. A French lesson can be published while Arabic is being prepared if the interface clearly indicates Arabic is unavailable.
- A lesson translation should track language, source content version, editor/reviewer and its own publication readiness.
- Arabic display must support RTL without changing the meaning or order of numeric assessment data.
- Never display an unreviewed translation or silently substitute another language when a translation is missing.
- Content accuracy and translation review should be assigned to qualified editorial reviewers.

## 13. Privacy, safety and Morocco scope

- Initial product scope is Morocco.
- This document does not claim Moroccan legal compliance.
- Obtain qualified local review for privacy, education, professional scope, hosting and retention obligations.
- Collect only information necessary for Academy functions.
- Do not collect real patient health information in V1. Do not allow patient names, faces, contact details, medical documents or other patient identifiers in Academy Community.
- Do not store sensitive patient information in browser storage.
- Provide reporting and moderation for personal health advice or identifiable health disclosures.
- Define account deletion, data export and retention periods for user data, moderation history, audit records and deleted content before production.
- Define consent, correction, backup and secure restoration behavior before production.
- Restrict access to private records and keep credentials/secrets out of frontend code and Git repositories.
- Use server-side environment configuration for secrets; never expose database credentials to the browser.
- Protect backups, logs, analytics and support workflows to the same data classification as the source records.

## 14. Operational and quality requirements

Before implementation, define:

- Production environment separation and secrets management.
- HTTPS and secure session-cookie configuration.
- Admin MFA and recovery, account-state transitions and session invalidation.
- One-time Admin bootstrap credential custody, delivery, expiry, revocation and operator responsibilities.
- Verified Admin recovery and continuity procedures for loss of account access, MFA loss, compromise and no second active Admin.
- Last-active-Admin safeguards against disabling, deleting, demoting or invalidating the final active account through ordinary account-management operations.
- Compromised-Admin restriction, session/credential revocation, evidence preservation, owner verification and MFA restoration procedures.
- CSRF protection for applicable state-changing requests.
- Database backups, restore tests and migration review.
- Email delivery, bounce handling and provider-independent configuration.
- Logging, alerting and rate-limit monitoring.
- Safe profile-picture upload validation and storage.
- Accessibility target and keyboard/screen-reader test plan.
- French/Arabic route and RTL browser test coverage.
- Content moderation response and escalation procedures.
- Recovery procedures for accidental publication or data corruption.

## 15. Open decisions register

These decisions must be resolved or deliberately deferred before the relevant feature is implemented:

1. Which authorized operators, out-of-band verification channel, credential custody controls, exact short expiry and audit/retention rules will be used for the one-time bootstrap, while preserving all bootstrap safeguards specified above?
2. What account deletion, data export and retention periods apply to user data, attempts, moderation history, audit records and deleted content?
3. What completion criteria apply to each learning activity?
4. Which future notification delivery channels and preferences will be supported? SMS and paid providers are not assumed for V1.
5. What are the moderation response targets, appeal steps, appeal reviewer rules and repeat-abuse escalation thresholds?
6. What source-quality criteria and qualified editorial-review standards apply to each Academy subject?
7. Which future lesson access levels or monetization options, if any, should be considered? V1 remains completely free with no payment functionality; any later paid feature requires separate product, privacy, consumer-protection and legal review.
8. What backup, restore and disaster-recovery targets are required?
9. Which Moroccan legal, educational, professional and data-protection requirements, including any applicable CNDP procedures, apply after qualified local review? None are declared satisfied by this document.
10. Which question formats, scoring rules and practice feedback details are required? V1 does not define official thresholds or certification.
11. What is the process for an Admin to request justified access to an individual student's records, including approval where required?
12. What image formats, file-size limits, storage, metadata handling and moderation rules apply to profile pictures?
13. What suspension periods, appeal steps and session behavior apply to suspended accounts?
14. Who is authorized to approve Admin recovery?
15. Which independent identity and authorization verification method will be used?
16. What secure communication channel will be used for recovery?
17. What is the protected procedure if the original Admin cannot be contacted?
18. What emergency procedure applies if the only active Admin is compromised, without automatic privilege escalation or premature removal of the last working Admin?
19. What evidence must be preserved during recovery or compromise response, and what retention period applies?
20. Is additional identity or qualification verification required for Teacher or Contributor invitees, beyond email ownership verification?
21. Can an existing Student account be converted to Teacher or Contributor, or must a separate account be created?
22. What expiration duration should Teacher and Contributor invitation tokens use?
23. Can an invitation be transferred to a different email address, and if so, what controlled process is required?
24. What should happen when a Teacher or Contributor invitation is never accepted?
25. Which operational safeguards and recovery process are required when no independent Admin is available to review Admin-authored content?

## 16. Recommended implementation sequence

1. Approve this functional scope and resolve or explicitly defer the high-impact open decisions.
2. Obtain qualified privacy, legal, educational and professional-scope review for the Morocco-first service.
3. Produce the detailed permission matrix, Admin-access policy and threat model.
4. Design and review the PostgreSQL domain model, constraints, content-versioning model and migration strategy.
5. Define server-only service boundaries, API/Server Action contracts, audit events and account-state transitions.
6. Define and review the one-time Admin bootstrap, last-active-Admin safeguards and Admin recovery procedures; then implement and test student registration, verification, mandatory Admin MFA, secure sessions and server authorization.
7. Implement content sources, versioned drafts, independent approval and publication controls.
8. Implement public lesson reading and independent French/Arabic translation states.
9. Implement authenticated QCM attempts, server-side scoring, answer-feedback timing and private student progress.
10. Implement public Community reading and authenticated publication, report and moderation workflows.
11. Add browser, accessibility, localization, authorization, privacy, audit and data-retention tests before release.

No V1 phase should introduce payment functionality, HomeCare, patient records or claims of professional verification. Future monetization is deferred and requires separate review.

## 17. Current project baseline

The existing project has an Academy presentation route and a French/Arabic frontend. The README describes Academy courses as non-backend features. There is no Academy database, authentication, API or persistence implementation in the inspected project.

The existing project uses Next.js App Router, React, TypeScript and Tailwind CSS. PostgreSQL and Prisma are planned technology only; this document does not configure or install them.

