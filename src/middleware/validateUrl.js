import Joi from 'joi'
const schema = Joi.object({ url: Joi.string().uri({ scheme: [/https?/] }).required() })
export function validateUrl(req, res, next) {
  const { error } = schema.validate(req.body)
  if (error) return res.status(400).json({ error: 'invalid_url' })
  next()
}
