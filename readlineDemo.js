import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question(
    "Enter Customer Name: ",
    (customer) => {

        rl.question(
            "Enter Food Item: ",
            (food) => {

                rl.question(
                    "Enter Quantity: ",
                    (qty) => {

                        console.log("\n========== ORDER CONFIRMATION ==========\n");

                        console.log(`Customer : ${customer}`);
                        console.log(`Food Item : ${food}`);
                        console.log(`Quantity : ${qty}`);

                        console.log("\nOrder Received Successfully 🍽️");

                        rl.close();

                    }
                );

            }
        );

    }
);