export class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

export class NotFoundError extends ApiError {
  constructor(message) {
    super(404, message);
  }
}

export class ConflictError extends ApiError {
  constructor(message) {
    super(409, message);
  }
}

export class BadRequestError extends ApiError {
  constructor(message) {
    super(400, message);
  }
}

export const catchError = (controllerFn) => {
  return (req, res) => {
    controllerFn(req, res).catch((error) => {
      if (error instanceof ApiError) {
        return res.status(error.statusCode).json({ error: error.message });
      }
      res.status(500).json({ error: "Error interno del servidor." });
    });
  };
};
