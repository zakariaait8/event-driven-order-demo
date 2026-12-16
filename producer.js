const fs = require("fs");

const eventData = {
  OrderPlaced: {
    orderId: "ORD-102",
    customerEmail: "zaitkhazant@gmail.com",
    items: "Mouse",
    timestamp: new Date().toISOString()
  }
};

fs.writeFileSync("event.json", JSON.stringify(eventData, null, 2));
console.log("Published OrderPlaced event for ORD-102");
