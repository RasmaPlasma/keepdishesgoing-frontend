# Keep Dishes Going (KDG) Frontend

## Challenges & Accomplishments

### Challenges
- **Integration with Keycloack:** Setting up authentication and authorization for secure access to endpoints.
- **Learning React:** Gaining proficiency in React for frontend development.

### Accomplishments

---

## ✅ Finished Features

- [x] **Restaurant Management:**
    - Owners can create restaurants with full details (name, address, cuisine, etc.).
    - Owners can manage dishes (create, edit as drafts, publish/unpublish, mark as out of stock).
    - Enforced a maximum of 10 published dishes per restaurant.
    - Scheduled dish publishing/unpublishing at a chosen time.

- [x] **Order Management:**
    - Customers can place orders without signing in.
    - Orders are validated for dish availability during checkout.
    - Restaurants can accept or reject orders with reasons.
    - Orders are auto-declined if not accepted within 5 minutes.
    - Orders can be marked as ready for pickup.

- [x] **Delivery Integration:**
    - Updated order tracking based on delivery events.

- [x] **Payment Integration:**
    - Integrated Stripe for payment sessions.

- [x] **Price Range Evolution:**
    - Implemented event sourcing for price range criteria.
    - Tracked historical price evolution for restaurants.

- [x] **Security:**
    - Secured endpoints with OAuth2 using Keycloak.
    - Implemented ownership checks for restaurant management.

- [x] **Other Features:**
    - Guesstimated delivery time calculation based on location, preparation time, and busyness.
    - Filtering and sorting for restaurants and dishes.
    - Real-time updates for views using polling.

---

## ❌ Unfinished / Planned Features

- [ ] UI for price change

