import type { ErrorRequestHandler } from "express";

type HttpError = Error & {
  statusCode?: number;
};

export const errorHandler: ErrorRequestHandler = (error: HttpError, _req, res, _next) => {
  const statusCode = error.statusCode ?? 500;
  const message =
    statusCode === 500 ? "Internal server error" : error.message;

  if (statusCode === 500) {
    console.error(error);
  }

  res.status(statusCode).json({
    error: {
      message,
    },
  });
};

