# Project Portfolio Hub

A modular, scalable webpage for showcasing all projects you've created and contributed to.

## What this includes

- Project cards generated from a central data file (`js/data/projects.js`)
- Search + filter controls for discoverability
- Reusable UI modules (`js/components` and `js/utils`)
- A GitHub repository creation guide section with `gh` CLI commands

## Edit your projects

Update `js/data/projects.js` and add your real project details:

- `name`
- `role`
- `involvement` (`Created` or `Involved`)
- `status`
- `stack`
- `summary`
- `repositoryUrl`
- `demoUrl`

## Run locally

```bash
python -m http.server 8000
# open http://localhost:8000
```
