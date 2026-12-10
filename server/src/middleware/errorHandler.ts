import type { ErrorRequestHandler } from "express";

const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
    const status = typeof error.status === 'number' && error.status >= 400 && error.status < 600 ? error.status : 500

    res.status(status).json({
        message: error.message,
        errors: error.errors
    })
}

export default errorHandler