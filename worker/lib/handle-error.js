export function handleError(error, status, details) {
    const body = {
        error,
        ...(details && { details }),
    };
    return Response.json(body, {
        status,
        headers: { "content-type": "application/json" },
    });
}
