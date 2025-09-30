import { NextFunction, Response, Request } from "express";
import { ApiError } from "../types/types";

/**
 * A middleware function that handles an error occuring within the function and 
 * returns the error status along with the error message if present.
 * @param err - The error that occurred
 * @param req - The request information
 * @param res - The response information
 * @param next - A next function that continues to next functionality
 */
export const errorHandler = (err: ApiError, req: Request, res: Response, next: NextFunction) => {
    const status = err.status || 500;
    res.status(status).json({
        message: err.message || "Internal server error",
        errors: err.errors || []
    });
};