# ADR 0001: Use Clean Architecture for the backend

Status: Accepted
Date: 2026-11-30

## Context
Nexus Learn's core logic (mastery model, readiness statuses, diagnosis) must be
easy to test, and the mastery model must be swappable (a rule-based baseline
versus Bayesian knowledge tracing). The database (PostgreSQL), the AI service
and the web framework are details that may change.

## Decision
Structure the backend in layers: domain, application, infrastructure,
presentation and main. Follow the dependency rule: source code dependencies
point only inward. The domain imports nothing from outside itself, SQL lives
only in infrastructure, and a composition root in main wires the layers together.

## Consequences
+ Domain logic can be unit tested without a database or a server.
+ The JSON repository can be replaced by PostgreSQL without changing the domain
  or the use cases.
- More files and indirection than a simple Express app.
- Needs discipline to keep imports pointing inward.