# University QR-Based Service Evaluation System

## 1. Project overview

The system allows university students to evaluate the quality of service received from university offices and individual workers.

The administrator manages university offices and workers. The administrator can generate:

1. An **office QR code** for an entire office.
2. An **individual worker QR code** for a specific worker.

A student scans a QR code with a phone camera. The browser opens the evaluation page. The student answers a short questionnaire and submits the evaluation without creating an account.

## 2. Main objectives

- Measure service quality objectively.
- Collect student feedback at the point of service.
- Compare service quality between offices.
- Evaluate individual workers.
- Identify areas that require improvement.
- Provide management with historical reports and trends.
- Reduce paper-based surveys.

## 3. Actors

### Super Administrator
Manages the complete platform.

### University Administrator
Manages the university's offices, workers, questionnaires and reports.

### Office Manager
Can manage workers and see reports for assigned offices.

### Student
Scans a QR code and submits an evaluation. No login should be required.

## 4. Office and worker model

Example:

University
- Admissions Office
  - Mary Johnson
  - John Smith
  - Peter Brown
- Finance Office
  - Alice Green
  - David White

Each worker belongs to exactly one office at a time.

## 5. QR code model

### Office QR

The office QR contains a URL such as:

`https://evaluation.university.edu/e/9x7...`

The token maps to:

- university
- office
- evaluation form
- QR type = OFFICE

When scanned, the student selects the worker who served them.

### Worker QR

The worker QR contains a different random token. The token maps to:

- university
- office
- worker
- evaluation form
- QR type = WORKER

The student does not need to select the worker because the worker is already known.

## 6. Recommended token strategy

Do not encode database IDs directly in the QR.

Avoid:

`/evaluate?officeId=15&workerId=22`

Use a cryptographically random token:

`/e/4H8mQ2...`

Store the token server-side in the QRCode table.

Benefits:
- harder to guess
- IDs are not exposed
- QR can be revoked
- QR can be regenerated
- the same public URL can be validated by the server

## 7. Student workflow

### Office QR workflow

1. Student scans office QR.
2. System validates token.
3. System loads university and office.
4. Student sees worker list.
5. Student selects the worker.
6. System loads the office evaluation form.
7. Student answers questions.
8. Student submits.
9. Backend validates answers.
10. Evaluation is stored.
11. Student receives thank-you page.

### Worker QR workflow

1. Student scans worker QR.
2. System validates token.
3. System identifies university, office and worker.
4. System loads evaluation form.
5. Student answers questions.
6. Evaluation is stored against the worker and office.
7. Student receives thank-you page.

## 8. Suggested questionnaire

Use a 1-5 rating scale:

1 = Very Poor
2 = Poor
3 = Average
4 = Good
5 = Excellent

Recommended questions:

- How would you rate the quality of service?
- How professional was the worker?
- How courteous was the worker?
- How clear was the information provided?
- How satisfied were you with the waiting time?
- Was your request resolved?
- Overall, how satisfied are you?
- What can the university improve?

Do not make the survey too long. Five to eight questions is a good starting point.

## 9. Database

### University

- id
- name
- created_at

### Office

- id
- university_id
- name
- code
- description
- location
- status
- created_at

### Worker

- id
- office_id
- first_name
- last_name
- employee_number
- position
- email
- phone
- status
- created_at

### EvaluationForm

- id
- university_id
- name
- active
- created_at

### Question

- id
- text
- type
- category
- active
- created_at

### FormQuestion

Connects questions to forms and controls ordering.

### QRCode

- id
- token
- type: OFFICE or WORKER
- university_id
- office_id
- worker_id nullable
- active
- created_at

### Evaluation

- id
- university_id
- office_id
- worker_id nullable
- qr_code_id
- form_id
- overall_score
- comment
- submitted_at

### EvaluationAnswer

- id
- evaluation_id
- question_id
- rating
- text_answer
- selected_option
- numeric_value

## 10. QR generation algorithm

When an administrator creates an office QR:

1. Create or select the office.
2. Generate a secure random token.
3. Insert a QRCode record:
   - type = OFFICE
   - office_id = selected office
   - worker_id = null
4. Construct public URL:
   `/evaluate/<token>`
5. Convert URL to QR image.
6. Show download/print options.

When creating a worker QR:

1. Select worker.
2. Verify worker belongs to the selected office.
3. Generate secure random token.
4. Insert QRCode:
   - type = WORKER
   - office_id = worker.office_id
   - worker_id = worker.id
5. Render public URL.
6. Download/print QR.

## 11. QR lifecycle

QR codes should have states:

- Active
- Disabled
- Revoked

If a worker leaves the university:

1. Disable the worker.
2. Disable their QR codes.
3. Keep old evaluations for reporting.

Do not delete historical evaluations.

## 12. Security

### Authentication
Administrator accounts sign in with email and password using Auth.js credentials and the `User` records stored in PostgreSQL. Passwords are verified against bcrypt hashes; the application does not provide public account registration. The `create-admin` script provisions the initial super administrator. Set `AUTH_SECRET` and `DATABASE_URL` through environment variables.

All `/admin` pages and `/api/admin/*` routes require an authenticated session. Student evaluation routes remain public and do not require an account.

### Authorization
Every query must be scoped to the administrator's university.

### Public evaluation
No student account is required.

### Input validation
Validate every question answer on the server.

### Rate limiting
Protect the public submission endpoint from spam.

### QR token
Use cryptographically random, non-sequential tokens.

### Audit logs
Record administrative actions such as:
- office created
- worker created
- worker disabled
- QR generated
- QR revoked
- questionnaire changed

## 13. Analytics

Dashboard should show:

- Total evaluations
- Average score
- Evaluations today
- Evaluations this month
- Office rankings
- Worker rankings
- Question/category scores
- Score distribution
- Trends over time
- Recent comments

Example:

Admissions Office
Overall: 4.42 / 5
Evaluations: 1,842

Professionalism: 4.70
Communication: 4.51
Waiting Time: 3.92
Service Quality: 4.45

## 14. Important reporting rule

Never rank a worker using a tiny sample without showing the number of evaluations.

Show:

`Mary Johnson - 4.72/5 - 487 evaluations`

instead of only:

`Mary Johnson - 4.72`

Management can then distinguish statistically meaningful results from small samples.

## 15. Recommended technologies

### Frontend
Next.js, TypeScript, React, Tailwind CSS.

### UI
shadcn/ui can be used for a clean administrative interface.

### Backend
For the starter project, Next.js Route Handlers are sufficient. If the platform grows into a larger university-wide/multi-university product, FastAPI is also a strong backend option.

### Database
PostgreSQL.

### ORM
Prisma.

### QR
The `qrcode` npm package for server-side QR image generation.

### Validation
Zod.

### Authentication
Auth.js credentials login is implemented for administrator accounts. University SSO/OAuth can be added later.

### Deployment
- Vercel for Next.js
- Managed PostgreSQL such as Neon, Supabase or another PostgreSQL provider
- Optional object storage for generated PDF reports

## 16. Recommended implementation phases

### Phase 1: Foundation
- Next.js project
- PostgreSQL
- Prisma
- Authentication
- University model
- Office model
- Worker model

### Phase 2: QR management
- Office QR creation
- Worker QR creation
- QR preview
- QR download
- QR printing
- QR activation/deactivation

### Phase 3: Evaluation
- Public QR route
- Worker selection for office QR
- Worker identification for worker QR
- Dynamic questions
- Validation
- Submission
- Thank-you page

### Phase 4: Analytics
- Office dashboard
- Worker dashboard
- Date filters
- Score calculations
- Charts
- Comments

### Phase 5: Administration
- Role-based permissions
- Audit logs
- Export to CSV/Excel
- PDF reports

### Phase 6: Production hardening
- Rate limiting
- Monitoring
- Backups
- Security testing
- Privacy policy
- Data retention rules

## 17. Suggested URL structure

Admin:

`/admin`
`/admin/offices`
`/admin/offices/[id]`
`/admin/workers`
`/admin/workers/[id]`
`/admin/questions`
`/admin/evaluation-forms`
`/admin/qr-codes`
`/admin/reports`

Public:

`/evaluate/[token]`

API:

`/api/admin/offices`
`/api/admin/workers`
`/api/admin/qr-codes`
`/api/public/evaluation/[token]`

## 18. Key design decision

Office QR and worker QR should both point to the same public evaluation engine. The only difference is the context resolved from the QR token.

OFFICE QR:
office known -> worker selected by student.

WORKER QR:
office known -> worker already known.

This avoids building two separate survey systems.

## 19. Future enhancements

- Tablet/kiosk mode
- SMS survey links
- Email survey links
- QR posters generated as PDF
- Department-level analytics
- University-wide ranking
- Automatic low-score alerts
- Sentiment analysis of comments
- Multi-language surveys
- University SSO
- Flutter mobile app for administrators
