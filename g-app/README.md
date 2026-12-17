# Good Basket

A static grocery storefront and separate admin page built with HTML, CSS and browser JavaScript. Product photos are bundled as local PNG files.

## Open the project

Open the project using a static preview/server such as VS Code Live Server, then visit `index.html` for the shop and `admin.html` for the admin dashboard. Use the same browser and same site origin for both pages so they share browser storage. Direct `file://` storage behavior varies by browser.

## Admin access

Demo login: `admin` / `basket2026`. These demo credentials are defined in `admin.js` and can be changed there. A static front-end login is only a convenience gate; it is not secure authentication.

## Features

- Browse and search grocery products with real PNG photos
- Add/remove items from the cart and enter delivery name, phone, address and PIN code
- Cash on delivery checkout
- Local AI meal assistant that ranks recipe ideas using basket matches, dietary choice, time, servings and available stock; add missing ingredients to the bag
- Admin inventory page to update stock counts or unlist items; out-of-stock labels show on the shop
- Admin order page showing customer contact, delivery address, order items, totals and delivery/payment status
- Inventory changes synchronize between storefront and admin tabs through local storage events

## Storage note

Accounts, cart, inventory and orders are saved in the current browser's local storage. The admin can see orders placed in that same browser storage. This HTML/CSS/JavaScript-only project has no server or cloud sync, so it does not share orders between different devices or browsers. The meal assistant runs locally with catalog and dietary rules; it does not send data to an external AI service.
