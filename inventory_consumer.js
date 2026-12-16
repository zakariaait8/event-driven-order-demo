const fs = require("fs");
const data = JSON.parse(fs.readFileSync("event.json", "utf8"));
const order = data.OrderPlaced;

console.log(`Updating inventory for order ${order.items} and ${order.orderId}`);