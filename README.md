# BotArena

Replayable sealed-bid delivery-order duels between autonomous bots. Static app, no network, no build step.

## Open
Open `game/index.html` in desktop Chrome (double-click works).

## Rules
30 orders (size 1–5, ceiling 8–28), each bot starts with 24 capacity, cost 3/unit.
Hidden integer bids; valid if > cost, ≤ ceiling, enough capacity. Lowest valid wins,
ties by fixed seat priority. Winner earns bid − cost. Sequence played twice, seats swapped.

## Bot interface
A bot is `fn(state) -> integer bid | null`. State:
`{order:{size,ceiling}, myCap, oppCap, idx, left, myScore, oppScore, seed, seat}`.
Add a bot: add an entry to `BOTS` in `game/index.html` with `desc` and deterministic `fn`.

Built-ins: Sprint, Marge, Taktik, Zufall-fix, Taktik-v2.
Screens: Arena, Replay (seed + log hash), Leaderboard, Version comparison, Developer (JSON export/import).
