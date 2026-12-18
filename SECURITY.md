# Security policy

## Reporting

Do not report vulnerabilities in public issues. Contact the repository owner privately with a concise reproduction, affected commit/version, and impact. Do not include production personal data or credentials in the report.

## Security baseline

This project handles identity and may later hold sensitive property and financial information. Authentication, server-side authorization, RLS, validation, safe redirects, private storage defaults, and secret handling are mandatory. Details live in [the security model](docs/security/security-model.md), [tenant isolation](docs/security/tenant-isolation.md), and [data privacy](docs/security/data-privacy.md).

## Current limitations

The foundation is not a security certification or GDPR compliance claim. Dependency advisory scans, staged/repository secret scans, Conventional Commit checks, and GitHub Actions workflow analysis run locally or in CI. GitHub's repository-level Dependabot/secret-scanning alerts depend on repository settings; CI scans do not replace credential rotation or history cleanup after a leak.

Invitation acceptance, rate limiting, malware scanning, production monitoring, retention workflows, source-level SAST, and external security review remain future work. Never use production data for local or automated tests.
