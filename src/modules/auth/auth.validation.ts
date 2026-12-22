import Joi from "joi";
import { Gender } from "../../models/user.model.js";
import { isValidOBJ } from "../../middleware/validation.middleware.js";

export const registerSchema = {
  body: Joi.object({
    userName: Joi.string().trim().min(3).max(30).required().messages({
      "string.empty": "User name is required",
      "string.min": "User name must be at least 3 characters",
      "string.max": "User name must not exceed 30 characters",
      "any.required": "User name is required",
    }),

    email: Joi.string().trim().email().required().messages({
      "string.empty": "Email is required",
      "string.email": "Please enter a valid email address",
      "any.required": "Email is required",
    }),

    password: Joi.string()
      .min(8)
      .max(64)
      .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
      .required()
      .messages({
        "string.empty": "Password is required",
        "string.min": "Password must be at least 8 characters",
        "string.max": "Password must not exceed 64 characters",
        "string.pattern.base":
          "Password must contain at least one uppercase letter, one lowercase letter, and one number",
        "any.required": "Password is required",
      }),

    confirmPassword: Joi.string()
      .valid(Joi.ref("password"))
      .required()
      .messages({
        "string.empty": "Confirm password is required",
        "any.only": "Password confirmation does not match",
        "any.required": "Confirm password is required",
      }),

    otp: Joi.string()
      .trim()
      .length(5)
      .pattern(/^[0-9]{5}$/)
      .required()
      .messages({
        "string.empty": "OTP is required",
        "string.length": "OTP must be exactly 5 digits",
        "string.pattern.base": "OTP must contain numbers only",
        "any.required": "OTP is required",
      }),

    gender: Joi.string()
      .valid(...Object.values(Gender))
      .messages({
        "string.empty": "Gender is required",
        "any.only": "Gender must be one of the allowed values",
        "any.required": "Gender is required",
      }),
  }).required(),
};

export const otpSchema = {
  body: Joi.object({
    email: Joi.string().trim().email().required().messages({
      "string.empty": "Email is required",
      "string.email": "Please enter a valid email address",
      "any.required": "Email is required",
    }),
  }).required(),
};

export const loginSchema = {
  body: Joi.object({
    email: Joi.string().trim().email().required().messages({
      "string.empty": "Email is required",
      "string.email": "Please enter a valid email address",
      "any.required": "Email is required",
    }),

    password: Joi.string().required().messages({
      "string.empty": "Password is required",
      "any.required": "Password is required",
    }),
  }).required(),
};

export const updateProfileSchema = {
  body: Joi.object({
    userName: Joi.string().trim().min(3).max(30).messages({
      "string.empty": "User name cannot be empty",
      "string.min": "User name must be at least 3 characters",
      "string.max": "User name must not exceed 30 characters",
    }),

    email: Joi.string().trim().email().messages({
      "string.empty": "Email cannot be empty",
      "string.email": "Please enter a valid email address",
    }),

    gender: Joi.string()
      .valid(...Object.values(Gender))
      .messages({
        "any.only": "Gender must be one of the allowed values",
      }),
  })
    .min(1)
    .required()
    .messages({
      "object.min": "At least one field must be provided",
      "object.base": "Request body must be an object",
      "any.required": "Request body is required",
    }),
};

export const changePasswordSchema = {
  body: Joi.object({
    oldPassword: Joi.string().required().messages({
      "string.empty": "Old password is required",
      "any.required": "Old password is required",
    }),

    newPassword: Joi.string()
      .min(8)
      .max(64)
      .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
      .invalid(Joi.ref("oldPassword"))
      .required()
      .messages({
        "string.empty": "New password is required",
        "string.min": "New password must be at least 8 characters",
        "string.max": "New password must not exceed 64 characters",
        "string.pattern.base":
          "Password must contain uppercase, lowercase, and a number",
        "any.invalid": "New password must be different from old password",
        "any.required": "New password is required",
      }),

    confirmPassword: Joi.string()
      .valid(Joi.ref("newPassword"))
      .required()
      .messages({
        "string.empty": "Confirm password is required",
        "any.only": "Password confirmation does not match",
        "any.required": "Confirm password is required",
      }),
  }).required(),
};

export const getUserSchema = {
  params: Joi.object({
    userId: Joi.string().custom(isValidOBJ).required().messages({
      "any.invalid": "Invalid user ID",
      "any.required": "User ID is required",
    }),
  }).required(),
};
