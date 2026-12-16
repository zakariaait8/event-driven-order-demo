# Event-Driven Order Demo

A beginner-friendly Node.js exercise practicing **Event-Driven Architecture** using an `OrderPlaced` event and independent consumers.

## What This Project Does
- `producer.js`: Creates an `OrderPlaced` event object and writes it to `event.json`.
- `email_consumer.js`: Reads `event.json` and logs a confirmation email message.
- `inventory_consumer.js`: Reads `event.json` and logs an inventory update message.

## What I Learned
- **Loose coupling:** Producers and consumers do not depend on each other directly, so new consumers can be added without changing existing ones.
- **Resilience & responsiveness:** Fast tasks (like sending an email) do not have to wait on slower tasks (like updating inventory).
- **Eventual consistency:** Different parts of a system may catch up at slightly different times rather than all at once.

## How to Run
```bash
node producer.js
node email_consumer.js
node inventory_consumer.js
