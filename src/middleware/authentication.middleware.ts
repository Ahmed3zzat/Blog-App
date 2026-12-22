
import Jwt, { type JwtPayload } from "jsonwebtoken";
import type { NextFunction, Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import DatabaseServices from "../DB/db.service.js";
import { User, type IUser } from "../models/user.model.js";

export const isAuthentication = () =>
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const _User = new DatabaseServices<IUser>(User);
    const { authorization } = req.headers;

    if (!authorization) {
      return next(new Error("Authentication required", { cause: 401 }));
    }

    const [bearer, token] = authorization.split(" ");

    if (bearer !== "Bearer" || !token) {
      return next(new Error("Authentication required", { cause: 401 }));
    }

    try {
      const payload = Jwt.verify(
        token,
        process.env.JWT_SECRET!,
      ) as JwtPayload & { id: string };

      const user = await _User.findOne(
        { _id: payload.id },
        undefined,
        "-password",
      );

      if (!user) {
        return next(new Error("User not found", { cause: 401 }));
      }

      if (user.isDeleted) {
        return next(new Error("User Deleted", { cause: 401 }));
      }

      if (user.frozen) {
        return next(new Error("Account is frozen", { cause: 403 }));
      }

      if (!user.isActivated) {
        return next(new Error("Account is not activated", { cause: 403 }));
      }

      req.user = user;

      next();
    } catch (error) {
      return next(error);
    }
  });
