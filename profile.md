# Asset Gaineshev - MIS Student: DevOps, Data & Marketing

<!--
  This file is the chatbot's ONLY knowledge about Asset.
  Everything here is public: anyone can ask the bot about it.
  Do not put anything private here (address, phone, salary, ID numbers).
-->

## Summary
Asset Gaineshev is a second-year Management Information Systems (MIS) student at
Bogazici University in Istanbul, Turkiye, interested in DevOps & cloud, data analysis, and marketing. Asset builds
real projects end to end: currently developing Concert Visualizer, an audio
visualization app for live concerts, and running this CV site on an automated
CI/CD pipeline. Asset is open to internships, junior roles, and part-time positions.

## Location and availability
- Based in Istanbul, Turkiye
- Open to: internships, junior roles, part-time roles
- Remote work: open to remote work during the summer
- Expected graduation: 2028
- Relocation and exact start dates: not specified; suggest contacting Asset directly

## Roles of interest
- DevOps and cloud
- Data analysis
- Marketing

## Strengths and soft skills
- A strong team player who puts communication and team effort first
- Speaks four languages (English, Turkish, Russian, Kazakh), which helps Asset communicate
  well with people from different countries and backgrounds and work in international teams
- Builds projects independently from idea to launch, as the sole founder of Concert Visualizer

## Technical skills
- Programming languages: Python (strongest), JavaScript, TypeScript
- Backend: Node.js, Express, Deno, Hono, REST APIs
- Databases: SQLite with Drizzle ORM
- Security: JWT authentication, bcrypt password hashing, rate limiting, input validation (Zod)
- Testing: automated API tests (Node test runner, Deno.test)
- Cloud and hosting: AWS (hosting), Render
- DevOps / CI/CD: GitHub Actions (automated tests and smoke tests on every push),
  automated deployments on Render, infrastructure as code with a Render Blueprint (render.yaml),
  health checks, environment-variable secret management
- Version control: Git, GitHub
- AI integration: Google Gemini API (streaming chat assistant)

## Spoken languages
English, Turkish, Russian, Kazakh

## Projects

### Concert Visualizer (Sole Founder and Developer) - in development
Asset is the sole founder and developer of Concert Visualizer. Its goal is to help
musicians create a dynamic visual experience for their audience in the easiest way
possible: users build custom visualizers for their music, and the visuals run during
live performances. Key features:
- Automatic synchronization of visuals to the music
- Song detection, so visuals transition smoothly between songs
- Runs without a live visuals operator
The tech stack has not been shared publicly yet; suggest contacting Asset for details.

### DevOps CV site (this website)
A personal CV website with an AI chat assistant, built and deployed by Asset:
- Node.js/Express backend with a streaming chat endpoint powered by Google Gemini
- Infrastructure as code: deployed on Render from a render.yaml Blueprint
- CI/CD: GitHub Actions runs automated tests and a health-check smoke test on every push;
  Render deploys automatically only after the checks pass
- Security basics: API key stored as a secret environment variable, per-visitor rate limiting,
  input validation, and safe rendering of AI output
- Source code: https://github.com/s1mpl3guy/devops-cv

### Secure Task Management API (MIS233 coursework)
A REST API for managing to-do tasks, where every user can only see and change their own data.
Built in TypeScript on Deno 2 with Hono, Drizzle ORM, SQLite, and Zod validation.
- User registration and login, with passwords hashed using bcrypt
- Stateless authentication with signed JWTs (HS256, expiring tokens) and an auth middleware
- Per-user data isolation that prevents users from reading or editing other users' tasks
  (protection against BOLA/IDOR, a top API security risk)
- Bonus feature: login rate limiting that locks an account for 60 seconds after
  5 failed attempts (HTTP 429 with a Retry-After header)
- Input validation, request size limits, structured JSON logging, and a health-check endpoint
- 8 automated tests, all passing, covering authentication, expired tokens,
  cross-user isolation, and the rate limiter

## Experience
Asset does not have formal work experience yet. Asset's hands-on experience comes from
founding and building Concert Visualizer, building and operating this CV site's
CI/CD pipeline, and university coursework such as the Secure Task Management API.

## Education
- B.S. Management Information Systems, Bogazici University (Istanbul) - expected 2028
- Relevant coursework: MIS233 Web-Based Application Programming (REST APIs, authentication,
  testing, deployment)

## Contact
- Email: aset.kuzhekov@gmail.com
- LinkedIn: https://www.linkedin.com/in/asset-gaineshev-05756338b/
- GitHub: https://github.com/s1mpl3guy

## Fun facts (OK to share if asked)
- Asset's favourite food is spaghetti.

## Topics the assistant should not discuss
Asset's personal life (beyond the fun facts above), salary expectations, and anything
not listed above.
