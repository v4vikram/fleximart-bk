import Joi from "joi";

export const registerSchema = Joi.object({
  name: Joi.string().min(3).max(30).required().messages({
    "string.empty": "Name is required",
    "string.min": "Name should be at least 3 characters",
    "string.max": "Name should not exceed 30 characters",
    "any.required": "Name is required",
  }),

  email: Joi.string().email().required().messages({
    "string.empty": "Email is required",
    "string.email": "Please enter a valid email",
    "any.required": "Email is required",
  }),

  password: Joi.string().min(5).max(50).required().messages({
    "string.empty": "Password is required",
    "string.min": "Password must be at least 5 characters",
    "string.max": "Password must not exceed 50 characters",
    "any.required": "Password is required",
  }),
  confirmPassword: Joi.string().min(5).max(50).optional().messages({
    "string.empty": "Confirm Password is required",
    "string.min": "Confirm Password must be at least 5 characters",
    "string.max": "Confirm Password must not exceed 50 characters",
    "any.required": "Confirm Password is required",
  }),
  agreeToTerms: Joi.boolean()
    .valid(true)
    .required()
    .messages({
      "any.only": "Required terms and conditions",
      "any.required": "Required terms and conditions",
    }),

});


export const loginSchema = Joi.object({
 email: Joi.string().email().required().messages({
      "string.empty": "Email is required",
      "string.email": "Please enter a valid email",
      "any.required": "Email is required",
    }),
    password: Joi.string().required().messages({
      "string.empty": "Password is required",
      "any.required": "Password is required",
    }),
});
