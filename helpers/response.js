export function sendResponse(
    res,
    message,
    statusCode = 200
) {

    res.writeHead(statusCode, {
        "Content-Type":
        "text/plain; charset=utf-8"
    });

    res.end(message);

}