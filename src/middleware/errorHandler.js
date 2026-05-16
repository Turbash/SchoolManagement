const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  console.error(`[${new Date().toISOString()}] Error (${statusCode}):`, err.message);
  if (err.stack && process.env.NODE_ENV === 'development') {
    console.error(err.stack);
  }

  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({
      success: false,
      message: 'Duplicate entry detected',
    });
  }

  if (err.code === 'ER_NO_REFERENCED_ROW') {
    return res.status(400).json({
      success: false,
      message: 'Invalid reference',
    });
  }

  if (err.code?.startsWith('ER_')) {
    return res.status(400).json({
      success: false,
      message: 'Database error occurred',
    });
  }

  if (err.isValidationError) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  if (err.statusCode === 404) {
    return res.status(404).json({
      success: false,
      message: 'Resource not found',
    });
  }

  res.status(statusCode).json({
    success: false,
    message: statusCode === 500 ? 'Internal server error' : message,
  });
};

module.exports = errorHandler;
