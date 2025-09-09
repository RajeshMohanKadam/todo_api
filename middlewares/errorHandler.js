// Custom error class (optional)

export class AppError extends Error {
  constructor(message, statusCode) {
    super(message)
    this.statusCode = statusCode || 500
  }
}

export const errorHandler = (err, req, res, next) => {
  console.error('Error: ', err.message)

  res.status(err.statusCode || 500).json({
    status: 'error',
    message: err.message || 'Internavl Server Error',
  })
}
