# Dependency freshness report

## GitHub Actions (pinned in .github/workflows/)

| Package | Declared in | Requirement | Latest | Status |
| --- | --- | --- | --- | --- |
| `actions/checkout` | `check.yml, codeql.yml, dependency-freshness.yml, fork-check.yml, upstream-check.yml` | `actions/checkout@v7.0.1` | `7.0.1` | OK |
| `actions/setup-node` | `check.yml, fork-check.yml` | `actions/setup-node@v7.2.0` | `7.2.0` | OK |
| `actions/setup-python` | `dependency-freshness.yml, fork-check.yml, upstream-check.yml` | `actions/setup-python@v7.1.0` | `7.1.0` | OK |
| `github/codeql-action/analyze` | `codeql.yml` | `github/codeql-action/analyze@v4.39.7` | `4.39.7` | OK |
| `github/codeql-action/init` | `codeql.yml` | `github/codeql-action/init@v4.39.7` | `4.39.7` | OK |