const fs = require("fs");
const data = JSON.parse(fs.readFileSync("event.json", "utf8"));
const order = data.OrderPlaced;

console.log(`Sending confirmation email to ${order.customerEmail} for order ${order.orderId}`);