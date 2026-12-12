# LAB-28 evidence to reconcile

The website uses the supplied project record. Original archives, screenshots, logs and course documents are pending. Public records identify prior conversation, teammate reports, pending material or unfinished work. The expected filenames below are candidates from the project brief.

| Area | Expected material | Review |
| --- | --- | --- |
| Foundation, architecture, IDS and IPS | `Mohamed-VM-Evidence.zip`, supplementary evidence, VMware topology images, route output and Suricata/nftables exports | Confirm addresses, queue scope, versions, interfaces and recovery settings. Remove unrelated hosts and secrets from any public extract. |
| LAB-12 and LAB-15 | Original local rules, HTTP requests and matching EVE records | Compare published reconstructed rules with originals, confirm revisions and tie normalized marker detections to requests. |
| LAB-16 | Rule manifests, validation output, hash and duplicate checks, alert records | Confirm offline behavior and unchanged hashes. Keep full rollback unconfirmed unless a corresponding record is supplied. |
| LAB-23 | Boot journal excerpts, service enablement, routing and HTTP records | Establish timing of initialization and restored inspection. Track stopped-listener behavior as a separate outcome. |
| LAB-26 | Reviewed prototype source or screenshots and filter acceptance evidence | Review SSH tunnel reachability, EVE integration and filter behavior independently. Keep the prototype labeled unfinished. |
| LAB-27 | `Mohamed_LAB27_evidence.zip`, original curl output or timing CSV, EVE JSONL, configuration and correlation notes | Recompute means from original timings, confirm 5 legitimate and 3 marker requests per mode, audit skipped JSON line count and keep the sensor-originated run excluded from the matched comparison. |
| Mouad’s experiments | Separate archives, Suricata and firewall exports, tuning diffs, sanitized availability and scan summaries, replay mapping, EVE exports and parser output | Confirm environment details, ownership, reported results and the relationship between the 4/4 marker and 6/6 legitimate counts and LAB-27. Preserve HTTP and scan as separate test groups. |
| Course and presentation | Roadmap, lectures, assignment details and optional approved recording | Verify titles and citations from inspected material. Confirm author perspectives, university submission requirements and public link accessibility. |

## Publication workflow

1. Preserve original bytes and record hashes. Store originals privately outside the Git workspace or in the ignored `private-evidence/` folder outside `public/`.
2. Work from a copy. Inspect files individually for identities, credentials, keys, unrelated traffic, host metadata and other sensitive content. Exclude all unreviewed content from source control and build inputs.
3. For an EVE export, preserve skipped line numbers and counts. Keep source records intact and document changes made to the reviewed copy. Add an approved sanitized event dataset using `src/data/reviewed-eve.ts`.
4. Record the source filename, exact experiment mapping, date when supported, provenance status and approved public path in the evidence manifest. Update numerical summaries only after reconciliation and review.
5. For reviewed screenshots, use the evidence image component and write literal alt text. Add an optional recording only when an approved asset is supplied.
