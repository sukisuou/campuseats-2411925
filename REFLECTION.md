# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
- React automatically handles the DOM for us, while we focus on planning the outcome of our UI

2. Why must a component name start with a capital letter?
- to show that its a usable component

3. What does a fragment <>...</> do, and why not just use a <div>?
- to wrap everything inside return, since return needs a single element

4. Name one benefit of splitting the UI into small components.
- modularity

# Week 6 reflection

1. Explain, step by step, what happens from the moment you click **Place order** until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call `setOrders` yourself.

When **Place order** is clicked, it invokes the checkout handler `handlePlaceOrder` inside `CartPage.jsx`, which then calls `placeOrders` imported from `services/orders.js` that writes down the batch into the database (name, mahallah, time, orders). Afterward, `useMyOrders` runs `subscribeToMyOrders` imported from `services/orders.js` with an active `onSnapshot` query to Firestore. Firestone then pushes the updated snapshot back to browser, and `onSnapShot` callback calls `setOrders` inside `useMyOrders.js` to update React state and render the new card on `OrdersPage`. You never call `setOrders` yourself because Firestore is the single source of truth. Unlike localState, Firestore is updated via network, meaning updating it manually would risk unconfirmed orders or duplicates when `onSnaphot` fires later.

2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?

Orders is a top-level collection because both student and vendor need to see it, with student checking their own orders by `while('studentUid', '==', uid)`. If it was located underneath `vendors/{vendorId}/orders`, fetching a history would force the app to loop through every vendor just to find which vendor was bought from. Placing orders at the root lets one query grab everything immediately. As for copying `vendorName` and each item's name and price, Older orders should retain its history, instead of tracking live check, like a receipt. If it directly updates with database, if any prices changes, the history would be lying. Plus, copying is neat for a single history, since the page doesnt have to fetch from the database every single time. 

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

- **Firestore Path:** `vendors/2411925-furtive-katfe`
- **Fields:** `special` (boolean) and `specialEndsAt` (timestamp)
- **Code (`src/components/DailySpecial.jsx`):**
    ```js
    const specialVendor = vendors.find((v) => v.special) // line 21
    const diff = getPromoDiff(specialVendor?.specialEndsAt) // line 25
    ```