# ARA 1749 — Stand-Up Paddle Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1749 logo">

> Wind, tide and board length — know before you launch.

## What it does

Plans stand-up paddle sessions from distance, wind, tide (slack/flood/ebb), board length and paddler weight: glide speed, session time and pace, rest breaks, water to carry, estimated calories, a conditions score and a go / caution / no-go verdict with return-leg advice. The web page draws the board on calm water with wind arrows that scale with the forecast and includes a launch checklist.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (offline, deterministic)

```console
$ ./bin/ara1749 demo
SUP 8.0 km | board 10.5 ft | wind 9 km/h | tide flood
speed 4.4 km/h | time 1:49 | pace 13.7 min/km | breaks 1
water 0.9 L | est. 786 kcal | score 80/100 | verdict: go
```

## Run it

```console
./bin/ara1749 serve        # http://127.0.0.1:17490
./bin/ara1749 plan exemplo/sessao.json
./bin/ara1749 grafico assets/grafico.svg
make check
```

Local only: the server binds to `127.0.0.1:17490`. No network calls, no telemetry, no dependencies — Node.js standard library only (type stripping). The web UI is fully trilingual (EN/PT/ES selector, preference saved in your browser, English by default).

## API

`GET /api/health` → `{"ok":true,"agente":"ara1749","porta":17490}` · `GET /api/demo` · `POST /api/plan` with the example JSON.

## Tests

`make check` runs the test suite (including trilingual UI/README coverage), regenerates the chart and diffs it byte-for-byte, and runs the demo plus the main command on the bundled example.

## Privacy

Everything runs on your machine. Your data never leaves `127.0.0.1`; the only stored preference is the UI language in localStorage.

## Honest limits

Deterministic demo data is fictional. Speed is a simple glide model adjusted by wind and tide; real pace depends on chop, currents, board shape and technique. The conditions score is a heuristic — it cannot see offshore gusts, boat traffic or a tide turning against you mid-session.

⚠️ This is a planning aid, not a substitute for local forecasts, tide tables and waterway rules. Wear a leash and carry a PFD, paddle into the wind first, tell someone your route, and stay ashore when the return looks doubtful.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
