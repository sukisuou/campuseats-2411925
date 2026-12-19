# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): Google AI
- What I asked for: Reflection Question 1
- What I kept, changed or rejected, and why: automation of DOM tree with React
- One thing the AI got wrong and how I fixed it: None

## Week 2
- Tool(s): -
- What I asked for: -
- What I kept, changed or rejected, and why: -
- One thing the AI got wrong and how I fixed it: -

## Week 3
- Tool(s): Google Gemini
- What I asked for:
    1) how to use reduce() function
    2) help me make daily special
    3) help with state management in EXPLAIN.md
- What I kept, changed or rejected, and why: mainly following the structure given by the AI, removing certain fluff (`Object.keys()`, `?.`)
- One thing the AI got wrong and how I fixed it: -

## Week 4
- Tool(s): Google Gemini
- What I asked for:
    1) how to create orders page
    2) which parts in App should i modularize
    3) help me fix some css
    4) how to use hooks and contexts in pages
- What I kept, changed or rejected, and why: mostly all, learnt each components and their functions, and the `OrdersPage.jsx` displaying with orders details (id, items, ...details)
- One thing the AI got wrong and how I fixed it: Gemini only suggested flex-end, while the total never aligned with the prices, so i later added marginRight offset of 30px (somehow aligns 🤔) 

## Week 5
- Tool(s): Google Gemini
- What I asked for: 
    1) CSS-related fixes for clunky mechanics
    2) logic for promotion, openTime, and description states
- What I kept, changed or rejected, and why: 
    *accepted*: the styling for CSS and logic for promotion
    *changed*: learning to understand the logic of `useState` for `isVendorOpen` in `VendorPage.jsx` and `<textarea>` for description in `ProfilePage.jsx`
    *rejected*: creating a separate `utils/promo.js` file and kept `getPromoDiff()` directly inside DailySpecial.jsx to avoid extra files
- One thing the AI got wrong and how I fixed it: None, mostly written myself, Gemini only helped with bugs and errors

## Week 6
- Tool(s): Google Gemini
- What I asked for: 
    1) Guidance on migrating the hardcoded `DailySpecial` countdown and 20% drink discount to read live `special` and `specialEndsAt` Firestore fields via `useVendors()`
    2) Clarifying JavaScript optional chaining (`?.`)
    3) Reviewing `REFLECTION.md` questions, and M2 screenshots.
- What I kept, changed or rejected, and why: 
    *accepted*: Passing `specialVendor?.specialEndsAt` into `getPromoDiff`, and the `REFLECTION.md` Question 3 Firestore path/field breakdown
    *changed*: `getPromoDiff(specialEndsAt)` change using Firestore `timestamp.toMillis()` and optional chaining (`specialVendor?.specialEndsAt`)
    *rejected*: -
- One thing the AI got wrong and how I fixed it: The AI initially assumed `getPromoDiff()` was only called inside `DailySpecial.jsx` (which would have broken my external `getDiscount` calculation by passing `undefined`), and also suggested restricting the 20% drink discount strictly to items from `specialVendor` when my intended feature applies the discount to all `"Drinks"` items across the menu. I caught the external `getPromoDiff(specialVendor?.specialEndsAt)` call in the discount calculation and kept my category-wide `item.category === 'Drinks'` rule intact.

## Week 7
- Tool(s): Google Gemini
- What I asked for: 
    1) Fixing crashes in `DashboardPage.jsx` for the Daily Special `datetime-local` picker (missing `useState` import, missing `toLocalInput` helper, and `vendor` being null on initial load)
    2) Understanding rules from `firestore.rules` for `REFLECTION.md`
- What I kept, changed or rejected, and why: 
    *accepted*: adding the `toLocalInput` helper, `useState` and `useEffect` sync for `vendor?.specialEndsAt` in `DashboardPage.jsx`
    *changed*: -
    *rejected*: -
- One thing the AI got wrong and how I fixed it: none

## Week 8
- Tool(s): Google Gemini
- What I asked for:
    1) Help finishing `TODO 2` and `TODO 3`.
    2) Fixing the `useAuth must be used inside <AuthProvider>` error in `MenuItemCard.test.jsx`.
    3) Refactoring `getPromoDiff` out of `DailySpecial.jsx` into a pure `formatCountdown` helper in `src/features.js` for unit testing.
    4) Debugging `Minified React error #306` on `/admin` and helping with Week 8 `REFLECTION.md` answers.
- What I kept, changed or rejected, and why:
    *accepted*: Added `vi.mock('../hooks/useAuth.js', ...)` with `beforeEach` in `MenuItemCard.test.jsx` to match the component's `useAuth()` call. Extracted `formatCountdown(endTime)` into `src/features.js` so `vi.useFakeTimers()` actually runs inside the test.
    *changed*: Updated `MenuItemCard.jsx` to also use `formatCountdown` instead of keeping `getPromoDiff` inside `DailySpecial.jsx` (and used strict `!==` in `DailySpecial.jsx`).
    *rejected*: Skipped keeping `getPromoDiff` as a separate exported helper since `formatCountdown` covered both components cleanly.
- One thing the AI got wrong and how I fixed it: At first, the AI thought `error #306` was just a normal import/export mismatch on `AdminPage.jsx` or `Status.jsx` and forgot to check `React.lazy()`. Once I sent `App.jsx`, we spotted that `lazy()` requires default exports, so I converted the three lazy-loaded pages to default exports and redeployed with `npm run deploy`.