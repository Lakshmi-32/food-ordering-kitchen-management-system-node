import { createReadStream } from "node:fs";
import path from "node:path";

const reportFile = path.join(
    "data",
    "reports.txt"
);

export function streamReport(res) {

    res.writeHead(
        200,
        {
            "Content-Type":
            "text/plain; charset=utf-8"
        }
    );

    const stream =
        createReadStream(
            reportFile
        );

    stream.on(
        "error",
        () => {

            res.writeHead(
                404,
                {
                    "Content-Type":
                    "text/plain"
                }
            );

            res.end(
                "Report file not found."
            );

        }
    );

    stream.pipe(res);

}