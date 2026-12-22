
import Joi from "joi";
import { isValidOBJ } from "../../middleware/validation.middleware.js";


export const createBlogSchema = {
  body: Joi.object({
    title: Joi.string().trim().min(3).max(150).required().messages({
      "string.empty": "Blog title is required",
      "string.min": "Title must be at least 3 characters",
      "string.max": "Title must not exceed 150 characters",
      "any.required": "Blog title is required",
    }),

    content: Joi.string().trim().min(10).required().messages({
      "string.empty": "Blog content is required",
      "string.min": "Content must be at least 10 characters",
      "any.required": "Blog content is required",
    }),

    image: Joi.string().trim().uri().allow("").optional().messages({
      "string.uri": "Please provide a valid image URL",
    }),

    tags: Joi.array()
      .items(Joi.string().trim().min(2).max(30))
      .unique()
      .optional()
      .messages({
        "array.base": "Tags must be an array",
        "array.unique": "Tags must not contain duplicates",
      }),
  }).required(),
};

export const updateBlogSchema = {
  body: Joi.object({
    title: Joi.string().trim().min(3).max(150).messages({
      "string.empty": "Blog title cannot be empty",
      "string.min": "Title must be at least 3 characters",
      "string.max": "Title must not exceed 150 characters",
    }),

    content: Joi.string().trim().min(10).messages({
      "string.empty": "Blog content cannot be empty",
      "string.min": "Content must be at least 10 characters",
    }),

    image: Joi.string().trim().uri().allow("").messages({
      "string.uri": "Please provide a valid image URL",
    }),

    tags: Joi.array()
      .items(Joi.string().trim().min(2).max(30))
      .unique()
      .messages({
        "array.base": "Tags must be an array",
        "array.unique": "Tags must not contain duplicates",
      }),
  })
    .min(1)
    .required()
    .messages({
      "object.min": "At least one field must be provided",
      "any.required": "Request body is required",
    }),
};

export const getBlogSchema = {
  params: Joi.object({
    blogId: Joi.string().custom(isValidOBJ).required().messages({
      "any.invalid": "Invalid blog ID",
      "any.required": "Blog ID is required",
    }),
  }).required(),
};

export const deleteBlogSchema = {
  params: Joi.object({
    blogId: Joi.string().custom(isValidOBJ).required().messages({
      "any.invalid": "Invalid blog ID",
      "any.required": "Blog ID is required",
    }),
  }).required(),
};

export const updatePublishSchema = {
  params: Joi.object({
    blogId: Joi.string().custom(isValidOBJ).required().messages({
      "any.invalid": "Invalid blog ID",
      "any.required": "Blog ID is required",
    }),
  }).required(),
};

export const getBlogsSchema = {
  query: Joi.object({
    page: Joi.number().integer().min(1).default(1).messages({
      "number.base": "Page must be a number",
      "number.integer": "Page must be an integer",
      "number.min": "Page must be at least 1",
    }),

    limit: Joi.number().integer().min(1).max(100).default(10).messages({
      "number.base": "Limit must be a number",
      "number.integer": "Limit must be an integer",
      "number.min": "Limit must be at least 1",
      "number.max": "Limit must not exceed 100",
    }),

    search: Joi.string().trim().optional(),

    tag: Joi.string().trim().optional(),

    author: Joi.string().custom(isValidOBJ).optional().messages({
      "any.invalid": "Invalid author ID",
    }),

    isPublished: Joi.boolean().optional(),
  }).required(),
};
