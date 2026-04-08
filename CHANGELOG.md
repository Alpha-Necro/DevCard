# Changelog — DevCard

## [Final] — phase/final
- CLI agent: query portfolio, update project status
- GitHub API integration: live project status feed
- Docker deployment ready
- Gate: CLI commands work, Docker compose runs cleanly

## [v2] — phase/v2
- Node.js backend API: project registry served via REST
- backend/data/projects.json as data source
- Scripts in scripts/converters/ (not root)
- Gate: GET /projects returns structured JSON, frontend consumes it

## [MVP_v1] — phase/mvp-v1
- Source: DevCard/frontend/ (static portfolio HTML/CSS)
- Clean portfolio layout: bio, skills, project list from JSON
- No Projects/ subdirectory (other projects have their own repos)
- Gate: frontend loads in browser, project list renders from local JSON
