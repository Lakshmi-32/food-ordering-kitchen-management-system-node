import os from "node:os";
import { sendResponse } from "../helpers/response.js";

export function handleSystem(req, res) {

    const cpuInfo = os.cpus();
    const totalMemory =
    (os.totalmem() / 1024 / 1024 / 1024).toFixed(2);

const freeMemory =
    (os.freemem() / 1024 / 1024 / 1024).toFixed(2);

    const systemInfo = `

========== SYSTEM INFORMATION ==========

Operating System : ${os.platform()}

Architecture : ${os.arch()}

Hostname : ${os.hostname()}

Home Directory : ${os.homedir()}

Total Memory : ${os.totalmem()}

Free Memory : ${os.freemem()}

CPU Model : ${cpuInfo[0].model}

CPU Cores : ${cpuInfo.length}

========================================

`;

    sendResponse(
        res,
        systemInfo
    );

}