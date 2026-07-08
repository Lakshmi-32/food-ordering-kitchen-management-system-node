import http from "node:http";
import path from "node:path";
import fs from "node:fs/promises";

import { handleOrders } from "./routes/orders.js";
import { handleSystem } from "./routes/system.js";
import { handleUtility } from "./routes/utility.js";

const PORT = 3000;

// Folder paths
const folders = [
    "data",
    "logs",
    "reports",
    "backups"
];

// Initialize project folders
async function initialize() {

    for (const folder of folders) {

        await fs.mkdir(
            path.join(folder),
            { recursive: true }
        );

    }

    console.log("Project initialized");

}

const server = http.createServer(async (req, res) => {

    // Home
    if (req.url === "/") {

        res.writeHead(200, {
            "Content-Type": "text/plain; charset=utf-8"
        });

        res.end(
            "Welcome to Online Food Ordering & Kitchen Management System"
        );

        return;
    }

    // Orders
    if (
        req.url.startsWith("/order") ||
        req.url.startsWith("/orders") ||
        req.url.startsWith("/search") ||
        req.url.startsWith("/report")
    ) {

        return handleOrders(req, res);

    }

    // System
    if (req.url.startsWith("/system")) {

        return handleSystem(req, res);

    }

    // Utilities
    if (
        req.url.startsWith("/domain") ||
        req.url.startsWith("/buffer") ||
        req.url.startsWith("/util") ||
        req.url.startsWith("/assert")
    ) {

        return handleUtility(req, res);

    }

    // 404
    res.writeHead(404, {
        "Content-Type": "text/plain"
    });

    res.end("404 Page Not Found");

});

initialize().then(() => {

    server.listen(PORT, () => {

        console.log(
            `Server running at http://localhost:${PORT}`
        );

    });

});