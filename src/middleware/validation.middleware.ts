import type { Request, RequestHandler } from "express";
import type { CustomHelpers, ObjectSchema } from "joi";
import mongoose from "mongoose";

type SchemaType = {
  body?: ObjectSchema;
  query?: ObjectSchema;
  params?: ObjectSchema;
};

type ValidationSource = keyof SchemaType;

type ValidationResultType = {
  type: ValidationSource;
  errors: string[];
};

export const validation = (schemas: SchemaType): RequestHandler => {
  return (req, res, next) => {
    const validationResult: ValidationResultType[] = [];

    const entries = Object.entries(schemas) as [
      ValidationSource,
      ObjectSchema,
    ][];

    for (const [reqKey, schema] of entries) {
      const { error } = schema.validate(req[reqKey], {
        abortEarly: false,
      });

      if (error) {
        validationResult.push({
          type: reqKey,
          errors: error.details.map((err) => err.message),
        });
      }
    }

    if (validationResult.length) {
      return res.status(400).json({
        success: false,
        errors: validationResult,
      });
    }

    next();
  };
};




export const isValidOBJ = (value: unknown, helpers: CustomHelpers) => {
  if (!mongoose.isValidObjectId(value)) {
    return helpers.error("any.invalid");
  }

  return value;
};
