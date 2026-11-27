# AI working journal

Running log of prompts, what was accepted, challenged and overridden. Candidate: review and extend each entry
with your own reasoning before submission — you sign off every line.

| # | Asked the AI | Outcome | Accepted / Challenged / Overrode — why |
|---|---|---|---|
| 1 | Decompose the brief: entities, services, REST vs Kafka. | Proposed Claim / ClaimEvent / InfoRequest, single service, outbox. | **Accepted** single service: one consistency boundary, 2–3h budget. |
| 2 | Should we split into microservices (claims, notifications, reporting)? | AI suggested 3 services. | **Overrode**: cost of distributed consistency > benefit at this size; kept seams via Kafka instead. |
| 3 | Publish to Kafka directly from the endpoint? | AI first wrote `producer.Produce` inside the handler. | **Challenged**: dual-write risk. Replaced with transactional outbox + background publisher. |
| 4 | Make Kafka mandatory? | — | **Overrode**: `Kafka:Enabled` flag so the app starts locally without Docker (deliverable: "can be started locally"). |
| 5 | Where do state rules live? | AI spread checks across endpoints. | **Challenged**: moved into `ClaimWorkflow` so they're unit-testable; 8 tests. |
| 6 | Exposure definition. | AI used amount claimed only. | **Changed**: reserve when set, otherwise claimed; added "unreserved" count so managers know data quality. |
| 7 | Approve amount validation. | — | **Added**: approved ≤ claimed, rejection requires a reason. |
| 8 | Auth. | AI proposed full JWT + Identity. | **Deferred**: header identity behind a `CurrentUser` record so swapping is local; noted as shortcut. |
| 9 | Frontend structure for two user types. | Two apps vs one. | **Accepted** one app, lazy routes + role guards (brief requires single app). |
| 10 | Prioritisation. | — | Backend first and tested; frontend covers the core journey only. |
