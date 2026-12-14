# SkillBridge & Career Path Copilot (local prototype)

Requires Node.js 18+ only. No npm install, no internet, no API keys.

    cd skillbridge
    npm test          # runs the engine verification tests
    npm start         # then open http://localhost:5173

Optional: copy .env.example to .env to change PORT or turn on LLM_MODE=mock.
Files: server.mjs (static server), public/engine.js (all scoring logic), public/app.js + index.html (UI), test/engine.test.mjs.
