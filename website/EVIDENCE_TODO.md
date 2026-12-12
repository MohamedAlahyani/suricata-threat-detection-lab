# LAB-28 evidence to reconcile

Mohamed and Mouad supplied evidence in `evidance/`. The original files stay outside the public directory and are ignored by Git. The report distinguishes reviewed artifacts, conversation records, teammate reports, pending evidence and unfinished work.

| Area | Expected material | Review |
| --- | --- | --- |
| Foundation, architecture, IDS and IPS | Sensor version, interfaces, routes, forwarding and firewall snapshots received | The sensor addresses, connected routes, IPv4 forwarding and bidirectional queued HTTP were checked. Endpoint route exports and any optional topology screenshots remain pending. |
| Initial two-guest setup | Initial host and guest settings, network and baseline records | Exact VM resource allocations, guest versions, initial addresses, snapshot history and packet or scan baselines are unspecified. The diagram shows the conceptual topology. |
| LAB-12 and LAB-15 | Original local detection rules and allowed alert exports received | LAB-12 matching alerts are present. The complete LAB-15 client series and original encoded inputs remain pending. |
| LAB-16 | Rule manifests, validation output, hash and duplicate checks, alert records | Confirm offline behavior and unchanged hashes. Keep full rollback unconfirmed unless a corresponding record is supplied. |
| LAB-17 | Rule tuning diffs and labeled comparison inputs | Confirm the reported tuning and measure its effect. Earlier LAB-17 replay observations are cross-referenced under LAB-24. |
| LAB-20 | Original local drop rule and supplemental blocked alerts received | The rule excerpt matches the supplied file. The LAB-20 client trial log remains pending. |
| LAB-21 and LAB-22 | Scan trial mapping and legitimate service checks | Confirm the reported selective scan outcomes and availability checks, including controls and any SSH measurements. |
| LAB-23 | Journal, service enablement and active snapshots received | Snapshots support the enabled and active state. A complete stopped-listener test and a timestamped startup request series remain pending. |
| LAB-24 | Original EVE and normalized exports plus parser source received | Compared common event fields for 40 IDS and 25 IPS rows. Replay trial IDs, their original inputs and environment exports remain pending. |
| Mouad’s runtime configuration | Shared VMware VM setup and Suricata 8.0.3 confirmed by the project authors | A version output or startup log and corresponding interface, capture-mode, firewall and active-rule snapshots would document the exact run configuration. |
| LAB-25 | Trial manifests and client outcomes behind the consolidated 4/4 and 6/6 figures | Check overlap with the matched LAB-27 series. Keep HTTP and scan workloads separate. |
| LAB-26 | Reviewed prototype source or screenshots and filter acceptance evidence | Review SSH tunnel reachability, EVE integration and filter behavior independently. Keep the prototype labeled unfinished. |
| LAB-27 | Original IDS/IPS client output, EVE alert export and server log received | Verified 5 legitimate and 3 marker requests per mode. Recomputed means of 5.0252 ms and 7.5524 ms. The reviewed alert file had no malformed records. The historical skipped-line count remains unknown. |
| Course and presentation | Roadmap, lectures, assignment details and optional approved recording | Verify titles and citations from inspected material. Confirm author perspectives, university submission requirements and public link accessibility. |

## Publication workflow

1. Preserve original bytes and record hashes. Store originals privately outside the Git workspace or in the ignored `private-evidence/` folder outside `public/`.
2. Work from a copy. Inspect files individually for identities, credentials, keys, unrelated traffic, host metadata and other sensitive content. Exclude all unreviewed content from source control and build inputs.
3. For an EVE export, preserve skipped line numbers and counts. Keep source records intact and document changes made to the reviewed copy. The static explorer uses a six-event LAB-27 extract in `src/data/lab27-reviewed-events.json` with timestamps, documented lab endpoints and alert fields only.
4. Record the source filename, exact experiment mapping, date when supported, provenance status and approved public path in the evidence manifest. Update numerical summaries only after reconciliation and review.
5. For reviewed screenshots, use the evidence image component and write literal alt text. Add an optional recording only when an approved asset is supplied.
