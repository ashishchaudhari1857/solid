import { ErrorRequestHandler } from "express";
import { AppError } from "../utils/app.error";

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
    // If a response has already started, let Express close it.
    if (res.headersSent) {
        next(err);
        return;
    }

    if (err instanceof AppError) {
        res.status(err.status).json({ errors: [err.message] });
        return;
    }

    // Errors caused by the client, such as invalid JSON, carry a 4xx status.
    if (err.status >= 400 && err.status < 500) {
        res.status(err.status).json({ errors: ["Invalid request body"] });
        return;
    }

    // Log the details, but never send them to the client.
    console.error(err);
    res.status(500).json({ errors: ["Something went wrong"] });
};
