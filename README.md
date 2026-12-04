# Catchpad

Fresh dependency-free frontend for GitHub + Render. Run `npm ci`, `npm test`, `npm run build`, then `npm start` (port 4173). Node 22+.

## Implemented
World habitat with seven bounded roaming characters; four cosmetic preview stages; pause/reduced-motion support; accessible character buttons; Pokéball reveal; species detail pages; searchable Pulse catalogue; browser-local watchlist; first-come Drops information page; optional Phantom public-address connection. All artwork is bundled locally from PokeAPI's official-artwork sprite repository. Pokémon names/artwork belong to their owners. The wordmark is freshly typeset; original logo file was unavailable.

## Deployment
Use the included Render Blueprint in the confirmed My Workspace. It creates only a static frontend and rewrites deep links to index.html. No paid API service, database, worker, wallet secret, or backend migration is defined. Domain cutover must follow successful preview QA and backend CORS verification. No secrets belong in this repo. GitHub sync is not configured until the repository is created and pushed.

## Live integration boundary
The only current network integration is the existing public `https://api.catchpad.fun/health` endpoint. It reports reachability only. No backend execution flags or wallet transactions are changed. The first scene is explicitly a visual preview. The live habitat remains empty; sample characters are not presented as live tokens. Pulse is a catalogue; prices, volumes, holders and charts are not fabricated. Slab visual is a concept, not inventory. No purchases, claims, launch creation, payouts or transfers are enabled.

Before live launch, add a verified per-token feed: mint, species identifier, quote mint, market cap with currency/source/timestamp, bonding/migration status with transaction evidence, and append-only cosmetic milestone events. Persist milestones server-side using configured sustained market-cap thresholds. Current thresholds are deliberately unconfigured. Frontend `appearance()` is a rendering helper, not a security boundary or on-chain verifier. Integrate backend-authenticated purchase/claim flows separately after their contract and execution status are reviewed.

Drops need a verified inventory endpoint with mint, true slab image, current custody verification, drop ID, server opening/closing time, available slots and holder eligibility. Insured value and actual purchase cost must be separate. The visual artwork is not proof of custody.

Quantum is a cosmetic concept; no claim of quantum-resistant token security or future price appreciation is made.
