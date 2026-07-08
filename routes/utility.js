import { URL } from "node:url";
import { Buffer } from "node:buffer";
import assert from "node:assert";
import util from "node:util";
import dns from "node:dns";

import { lookupDomain } from "../services/dnsService.js";
import { sendResponse } from "../helpers/response.js";

const lookupPromise = util.promisify(dns.lookup);

export async function handleUtility(req, res) {

    const urlObj = new URL(
        req.url,
        `http://${req.headers.host}`
    );

    const pathname = urlObj.pathname;

    // DOMAIN LOOKUP
    if (pathname === "/domain") {

        const domain =
            urlObj.searchParams.get("name");

        if (!domain) {

            sendResponse(
                res,
                "Please provide a domain name.",
                400
            );

            return;

        }

        const result =
            await lookupDomain(domain);

        sendResponse(
            res,
            result
        );

    }

    // BUFFER DEMO
    else if (pathname === "/buffer") {

        const text =
            urlObj.searchParams.get("text");

        if (!text) {

            sendResponse(
                res,
                "Please provide text.",
                400
            );

            return;

        }

        const buffer =
            Buffer.from(text);

        const output = `

Original Text : ${text}

Buffer : ${buffer}

Decoded Text : ${buffer.toString()}

`;

        sendResponse(
            res,
            output
        );

    }

    // ASSERT DEMO
    else if (pathname === "/assert") {

        try {

            assert.ok(true);

            assert.equal(
                5,
                "5"
            );

            assert.notEqual(
                5,
                10
            );

            assert.deepStrictEqual(
                {
                    food: "Pizza"
                },
                {
                    food: "Pizza"
                }
            );

            sendResponse(
                res,
                "All Assertions Passed Successfully."
            );

        }

        catch (error) {

            sendResponse(
                res,
                error.message,
                500
            );

        }

    }

    // UTIL DEMO
    else if (pathname === "/util") {

        const order = {
            customer: "Lakshmi",
            food: "Biryani",
            qty: 2
        };

        const formatted =
            util.format(
                "Customer : %s\nFood : %s\nQuantity : %d",
                order.customer,
                order.food,
                order.qty
            );

        const inspected =
            util.inspect(
                order,
                {
                    colors: false,
                    depth: null
                }
            );

        const dnsResult =
            await lookupPromise(
                "google.com"
            );

        const output = `

===== util.format() =====

${formatted}

===== util.inspect() =====

${inspected}

===== util.promisify() =====

Google IP : ${dnsResult.address}

`;

        sendResponse(
            res,
            output
        );

    }

    else {

        sendResponse(
            res,
            "404 Page Not Found",
            404
        );

    }

}