# Promise in an out-of-order `<Pending>` breaks props outside it

https://github.com/QwikDev/qwik/issues/9854

1. `npm install && npm start`
2. Open http://localhost:3000 and click **player:**.

Expected: `player: First`. Actual: nothing changes and the console shows Q42.

It works with `outOfOrder: false` in `src/entry.ssr.tsx`.
