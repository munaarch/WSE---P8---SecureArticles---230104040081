const Joi = require("joi");

/* =======================
   Register
======================= */
const registerSchema = Joi.object({
  body: Joi.object({
    name: Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    role: Joi.string().valid("user", "admin").optional(),
  }).required(),

  params: Joi.object({}).required(),
  query: Joi.object({}).required(),
});

/* =======================
   Login
======================= */
const loginSchema = Joi.object({
  body: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }).required(),

  params: Joi.object({}).required(),
  query: Joi.object({}).required(),
});

/* =======================
   Refresh Token
======================= */
const refreshSchema = Joi.object({
  body: Joi.object({
    refreshToken: Joi.string().required(),
  }).required(),

  params: Joi.object({}).required(),
  query: Joi.object({}).required(),
});

module.exports = {
  registerSchema,
  loginSchema,
  refreshSchema,
};
