export function errorHandler(err, req, res, next) {
  const status = err.status || 500
  const message = err.message || 'internal_error'
  res.status(status).json({ error: message })
}
