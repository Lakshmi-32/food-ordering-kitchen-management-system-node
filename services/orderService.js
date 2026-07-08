import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { EventEmitter } from "node:events";
import { setTimeout, setInterval } from "node:timers";

const orderEmitter = new EventEmitter();

const orderFile = path.join(
    "data",
    "orders.txt"
);

const reportFile = path.join(
    "data",
    "reports.txt"
);

const backupFile = path.join(
    "backups",
    "orders-backup.txt"
);

const logFile = path.join(
    "logs",
    "activity.log"
);
orderEmitter.on(
    "newOrder",
    (customer, food) => {

        console.log(
            `🍽️ New Order : ${customer} ordered ${food}`
        );

        setTimeout(() => {

            console.log(
                `✅ Order confirmed for ${customer}`
            );

        },3000);

    }
);
setInterval(()=>{

console.log(
"👨‍🍳 Kitchen Status : Running..."
);

},30000);
export async function placeOrder(
customer,
food,
qty
){

const orderId =
crypto.randomUUID();

const order = `

Order ID : ${orderId}

Customer : ${customer}

Food : ${food}

Quantity : ${qty}

`;

await fs.appendFile(
orderFile,
order
);

await fs.appendFile(
reportFile,
order
);

await fs.writeFile(
backupFile,
order,
{flag:"a"}
);

await fs.appendFile(
logFile,
`${new Date()}
${customer} placed order\n`
);

orderEmitter.emit(
"newOrder",
customer,
food
);

return orderId;

}
export async function getOrders(){

try{

return await fs.readFile(
orderFile,
"utf-8"
);

}

catch{

return "No Orders Found";

}

}
export async function searchOrder(
id
){

try{

const data =
await fs.readFile(
orderFile,
"utf-8"
);

const orders =
data.split(
"Order ID :"
);

const found =
orders.find(order=>
order.includes(id)
);

return found
? "Order ID :"+found
: "Order Not Found";

}

catch{

return "No Orders Found";

}

}