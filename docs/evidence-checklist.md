# Evidence Collection Checklist

Every experiment must include sufficient evidence to allow another team member to reproduce and verify its results.

## Required Evidence

- [ ] Experiment objective
- [ ] Author and contribution attribution
- [ ] Date, time and timezone
- [ ] Source and destination IP addresses
- [ ] Exact commands and options
- [ ] Expected and actual results
- [ ] Relevant packet captures
- [ ] Relevant Suricata alerts and flow records
- [ ] Configuration validation output
- [ ] Detection limitations
- [ ] Teammate verification

## Security and Sanitization

Before committing any evidence:

- [ ] Remove passwords and credentials
- [ ] Remove private SSH keys
- [ ] Remove API keys and access tokens
- [ ] Review packet captures for sensitive payloads
- [ ] Remove unrelated personal information
- [ ] Verify traffic belongs exclusively to the authorized laboratory
- [ ] Review configuration files for secrets

## Contribution Attribution

Each experiment must identify its actual author and reviewer. Local practice implementations must be distinguished from assigned team deliverables.

## Acceptance

Evidence is considered complete when another team member can reproduce the experiment using the documented procedure.