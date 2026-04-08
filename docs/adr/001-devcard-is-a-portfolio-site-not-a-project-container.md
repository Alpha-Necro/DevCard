# ADR-001: DevCard is a portfolio site — not a project container
Date: 2026-04-08
Status: ACCEPTED

## Context
Legacy DevCard/Projects/ contained GAIA, Ayzi, Hopes, and 15+ other projects. DevCard had no clean identity.

## Decision
DevCard is a portfolio site + project data API only. All other projects have their own repos under D:\Projects\.

## Consequences
Clean single responsibility. No nested projects.

## Rejected Alternatives
Projects/ subdirectory: rejected — already eliminated.
