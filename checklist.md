# Code Checklist – `useLocalStorageState` task

Tick everything off before you open a pull‑request. A clean checklist means *faster reviews* and *higher scores*.

1. **\[NAMING]** – Pick precise, intention‑revealing names.

   * The hook **must** start with `use` → `useLocalStorageState` (✅ not `localStorageHook`).
   * Variables mirror what they hold – e.g. `serialize` not `stringifyFn`, `reset` not `clearAll`.

2. **\[REACT PATTERNS]** – Use the object‑literal method shorthand *and* arrow functions where appropriate.

   **BAD:**

   ```js
   const options = {
     serialize: function (v) {
       return JSON.stringify(v);
     },
   };
   ```

   **GOOD:**

   ```js
   const options = {
     serialize(v) {
       return JSON.stringify(v);
     },
   };
   ```

3. **\[HOOK RULES]** – Call hooks *unconditionally* and *top‑level*.

   * No hooks inside `if`, `for`, or callbacks.
   * `useState` initialiser should be a **function** if expensive.

4. **\[SIDE EFFECTS]** – Always clean up after `useEffect` listeners or timers.

   * Remove event listeners in the return callback.
   * Guard writes with `typeof window !== 'undefined'`.

5. **\[LINT]** – `npm run lint` shows **0 errors** and **0 warnings** (ESLint + Prettier).

If every box is ticked, hit *Create pull request* with confidence! 🚀
