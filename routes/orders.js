import { URL } from "node:url";
import { createReadStream } from "node:fs";

import {
    placeOrder,
    getOrders,
    searchOrder
} from "../services/orderService.js";

import { sendResponse } from "../helpers/response.js";

export async function handleOrders(req, res) {

    const urlObj = new URL(
        req.url,
        `http://${req.headers.host}`
    );

    const pathname = urlObj.pathname;

    // PLACE ORDER
    if (pathname === "/order") {

        const customer =
            urlObj.searchParams.get("customer");

        const food =
            urlObj.searchParams.get("food");

        const qty =
            urlObj.searchParams.get("qty");

        if (!customer || !food || !qty) {

            sendResponse(
                res,
                "Missing customer, food or quantity.",
                400
            );

            return;
        }

        const orderId =
            await placeOrder(
                customer,
                food,
                qty
            );

        sendResponse(
            res,
            `Order Placed Successfully

Order ID : ${orderId}`
        );

    }

    // VIEW ORDERS
    else if (pathname === "/orders") {

        const data =
            await getOrders();

        sendResponse(
            res,
            data
        );

    }

    // SEARCH ORDER
    else if (pathname === "/search") {

        const id =
            urlObj.searchParams.get("id");

        if (!id) {

            sendResponse(
                res,
                "Please provide Order ID",
                400
            );

            return;
        }

        const result =
            await searchOrder(id);

        sendResponse(
            res,
            result
        );

    }

    // DOWNLOAD REPORT
    else if (pathname === "/report") {

        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        const stream =
            createReadStream(
                "data/reports.txt"
            );

        stream.on("error", () => {

            sendResponse(
                res,
                "Report not found",
                404
            );

        });

        stream.pipe(res);

    }

}