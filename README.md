# Trevor Malone | Network Engineering & Cybersecurity

[![Portfolio](https://img.shields.io/badge/Portfolio-trevormalone.dev-0891b2)](https://trevormalone.dev)
[![CI](https://github.com/Tmalone1250/trevor-malone-portfolio-glow/actions/workflows/ci.yml/badge.svg)](https://github.com/Tmalone1250/trevor-malone-portfolio-glow/actions)
![Focus](https://img.shields.io/badge/Focus-Network%20Defense-blue)
![Mission](https://img.shields.io/badge/Mission-2028-6366f1)

## Overview

This repository contains my professional portfolio and serves as a living record of my development in network engineering, cybersecurity, infrastructure security, and artificial intelligence.

With a background in software development, AI engineering, corporate security operations, and IT asset management, I am building toward a career focused on securing networks, defending critical infrastructure, and developing intelligent defensive security systems.

**Live portfolio:** [trevormalone.dev](https://trevormalone.dev)

## Mission 2028

Mission 2028 is my long-term professional development initiative focused on building technical expertise, practical experience, and research capabilities across networking and cybersecurity.

Core objectives include:

- Develop practical expertise in network engineering and network operations.
- Earn industry-recognized networking, cybersecurity, and cloud certifications.
- Design and evaluate AI-assisted network defense systems.
- Build and document reproducible home lab environments.
- Publish technical research, engineering case studies, and educational resources.
- Establish a foundation for future government contracting and critical infrastructure security work.

## Areas of Focus

| Domain | Focus |
|---|---|
| Systems Administration | Linux, Windows, Active Directory, virtualization, enterprise IT support |
| Network Engineering | TCP/IP, VLANs, routing, switching, network troubleshooting |
| Network Operations | Infrastructure monitoring, incident identification, service availability |
| Cybersecurity | Network defense, security controls, vulnerability management |
| Artificial Intelligence | Defensive AI agents, security automation, telemetry analysis |
| Cloud Infrastructure | Cloud networking, infrastructure security, secure deployment |
| DevSecOps | CI/CD, dependency security, automated validation, secret management |

## Network Engineering Home Labs

Practical networking exercises are documented through structured case studies, including network topology, configuration methodology, troubleshooting, validation results, and security considerations.

| Lab | Description | Status |
|---|---|---|
| LAB-002 | VLAN Segmentation & Inter-VLAN Routing | Completed |

LAB-002 demonstrates:

- Departmental VLAN segmentation
- IEEE 802.1Q trunking
- Native VLAN configuration
- Switch Virtual Interfaces (SVIs)
- Layer 3 inter-VLAN routing
- Connectivity verification
- Network troubleshooting

All exercises are conducted within authorized, controlled lab environments.

**Lab repository:** [Network+ Engineering Labs](https://github.com/Tmalone1250/network_plus)

## Systems Administration Labs

CompTIA A+ is the current certification priority. Systems administration training starts with Linux fundamentals and progresses toward Windows, virtualization and Active Directory. Labs will be published with sanitized evidence and verified results; planned exercises are not completed work.

| Lab | Description | Status |
|---|---|---|
| LAB-LNX-001 | Linux System Inventory | Completed; read-only inventory and retention validation |

**Study repository:** [A+ & Systems Administration Labs](https://github.com/Tmalone1250/a_plus)

## Research & Development

My research direction focuses on applying artificial intelligence and software engineering to defensive cybersecurity challenges.

Areas of interest include:

- AI-assisted network monitoring
- Network anomaly detection
- Intelligent security event correlation
- Automated defensive response
- Security telemetry analysis
- Infrastructure resilience

Research initiatives are exploratory unless explicitly identified as implemented and validated.

## Professional Development

Current certification focus:

- CompTIA A+ (220-1201 and 220-1202) — Primary preparation focus
- CompTIA Network+ (N10-009) — Networking labs ongoing; focused exam preparation resumes after A+

Long-term development areas:

- CompTIA Security+
- Cloud infrastructure and security certifications
- Advanced networking and defensive security technologies

My existing software and AI development experience provides a complementary foundation for security automation, engineering, and technical research.

## Portfolio Architecture

The portfolio is a static single-page application designed around maintainability, security, and controlled content publication.

### Technology Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- React Router
- GitHub Actions
- Vercel

### Security & Engineering Practices

- Least-privilege CI workflow permissions
- Commit-pinned GitHub Actions dependencies
- Automated TypeScript and ESLint validation
- Automated application regression tests
- Production bundle confidentiality testing
- Dependency vulnerability auditing
- Current-state secret scanning
- Security audit documentation
- No application backend or runtime credentials

The production bundle confidentiality tests verify that synthetic draft and archived content is excluded from generated website assets.

These controls reduce risk but do not constitute a guarantee of complete application security.

## Local Development

Node.js 22 and npm are used for development.

```bash
npm ci
npm run dev
```

npm is the canonical package manager. The committed package-lock.json must be preserved.

### Validation

```bash
npx tsc -p tsconfig.app.json --noEmit
npm run lint
npm test
npm run test:confidentiality
npm run build
npm run audit:check
npm audit --audit-level=high
```

### Production Build

```bash
npm run build
npm run preview
```

Production assets are generated in `dist/`.

Vercel provides static hosting and client-side route handling.

## Development Workflow

The repository follows a staged development and release workflow:

```text
Feature branch
    |
    v
Development branch (dev)
    |
    v
Release pull request
    |
    v
Automated CI and security validation
    |
    v
Production branch (main)
    |
    v
Vercel deployment
```

## Security & Audit Documentation

Security reviews and release readiness documentation are maintained through:

- [Audit Workflow](docs/AUDIT_WORKFLOW.md)
- [Audit Status](reports/AUDIT_STATUS.md)

```bash
npm run audit:sync
npm run audit:check
```

Never commit credentials, API keys, private keys, tokens, or sensitive environment files.

The application does not require runtime secrets or environment variables.

## Connect

- **Portfolio:** [trevormalone.dev](https://trevormalone.dev)
- **LinkedIn:** [Trevor Malone](https://www.linkedin.com/in/trevor-malone-dev)
- **GitHub:** [Tmalone1250](https://github.com/Tmalone1250)

---

*Building practical expertise in network engineering, defensive cybersecurity, and intelligent security systems.*

**Mission 2028 — Continuous Learning. Applied Engineering. Defensive Innovation.**