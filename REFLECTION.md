# Week 1 reflection
Answer each question in 1–3 sentences, in your own words.

1. *What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?*
- React automatically handles the DOM for us, while we focus on planning the outcome of our UI

2. *Why must a component name start with a capital letter?*
- to show that its a usable component

3. *What does a fragment <>...</> do, and why not just use a <div>?*
- to wrap everything inside return, since return needs a single element

4. *Name one benefit of splitting the UI into small components.*
- modularity


# Week 6 reflection
1. *Explain, step by step, what happens from the moment you click **Place order** until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call `setOrders` yourself.*

When **Place order** is clicked, it invokes the checkout handler `handlePlaceOrder` inside `CartPage.jsx`, which then calls `placeOrders` imported from `services/orders.js` that writes down the batch into the database (name, mahallah, time, orders). Afterward, `useMyOrders` runs `subscribeToMyOrders` imported from `services/orders.js` with an active `onSnapshot` query to Firestore. Firestone then pushes the updated snapshot back to browser, and `onSnapShot` callback calls `setOrders` inside `useMyOrders.js` to update React state and render the new card on `OrdersPage`. You never call `setOrders` yourself because Firestore is the single source of truth. Unlike localState, Firestore is updated via network, meaning updating it manually would risk unconfirmed orders or duplicates when `onSnaphot` fires later.

2. *Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?*

Orders is a top-level collection because both student and vendor need to see it, with student checking their own orders by `while('studentUid', '==', uid)`. If it was located underneath `vendors/{vendorId}/orders`, fetching a history would force the app to loop through every vendor just to find which vendor was bought from. Placing orders at the root lets one query grab everything immediately. As for copying `vendorName` and each item's name and price, Older orders should retain its history, instead of tracking live check, like a receipt. If it directly updates with database, if any prices changes, the history would be lying. Plus, copying is neat for a single history, since the page doesnt have to fetch from the database every single time. 

3. *Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.*

- **Firestore Path:** `vendors/2411925-furtive-katfe`
- **Fields:** `special` (boolean) and `specialEndsAt` (timestamp)
- **Code (`src/components/DailySpecial.jsx`):**
    ```js
    const specialVendor = vendors.find((v) => v.special) // line 21
    const diff = getPromoDiff(specialVendor?.specialEndsAt) // line 25
    ```


# Week 7 reflection
1. *Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.*

- **Code (`firestore.rules`):**
    ```js
    match /menu/{itemId} {
        allow read: if true;
        allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
    }
    ```
- `match /menu/{itemId}` : targets any individual menu item document inside a vendor's menu under `/vendors/{vendorId}`
- `allow read: if true;` : anyone can read meny items, even when not signed in
- `allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid)` : only admin OR signed-in vendor owner can create, update, or delete (CUD) a menu item
- **which condition stops**: any student or other vendor owners, since both conditions become false

2. *For users, vendors, menu and orders: who can read and who can write each one, according to your rules?*

| Collection | Who can read                           | Who can create | Who can update | Who can delete |
| ---------- | -------------------------------------- | -------------- | -------------- | -------------- |
| users      | user or admin                          | user (student) | admin or user  | admin          |
| vendors    | anyone approved, admin, or owner       | admin or owner | admin or owner | admin          |
| menu       | anyone (if true)                       | admin or owner | admin or owner | admin or owner | 
| orders     | student who placed it, owner, or admin | user (student) | owner or user  | user (student) |

3. *Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?*

Reac runs on user's browser, so hiding a button only changes the UI and does not lock the database. Anyone can open a DevTools to inspect the code or send a direct Firestore request to update a menu price. 

What actually stops it is the **Firestore rules** running on Google servers, which checks every single request before it touches the database. Based on the rules we have, it only allows an admin or a signed-in users whose UID matches the `vendorOwner(vendorId)` to change a menu item. Anyone else who are not allowed inside the rules will get rejected from the server side, which throws `permission denied` error or something.


# Week 8 reflection
1. *List your tests (at least 3). For each: what it checks, and what bug it would catch.*
- `validation.test.js`: Checks form and checkout validation rules. Catches bugs where empty or invalid inputs accidentally pass through.
- `features.test.js`: Checks pure `formatCountdown` function using `vi.useFakeTimers()` for 2 hr 5 min, under 1 min, ended, and missing endTime cases. Catches math bugs or broken expiration handling before displaying wrong time.
- `ProtectedRoute.test.jsx`: Checks that logged-out or unauthorized users get blocked from protected routes. Catches security leaks where someone shouldnt be able to view a route.

2. *Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.*
First, I ran `firebase init hosting` after building the app, setting `dist` as the public folder, turned on single-app rewrites, and added `deploy` script inside `package.json`. Then, I ran `npm run deploy` to build and upload both app and `firestore.rules` to `campuseats-2411925`. My live URL after deploying is https://campuseats-2411925.web.app/, and was tested with deep routes like `/orders`. One problem I hit was opening `/admin` crashed the app with `Minified React error #306 (args[]=undefined)`, which also showed up on the dev. Turns out `React.lazy()` requires default export, while most of my pages were using named exports. Changing those fixes the crash, then re-running `npm run deploy` pushed the working build live again.

3. *One decision from Weeks 5–8 you would make differently now, and why.*
- **What I'd change**: Seperate pure logic from Firebase code right from the start.
- **Why**: Earlier, I had `getPromoDiff` directly inside `DailySpecial.jsx` which calls Firestore's `.toMillis()`, then imported into `MenuItemCard.jsx`. When Week 8 required unit testing, the cououpling forced me to refactor both components cleaner, hence avoicing cross-component imports.