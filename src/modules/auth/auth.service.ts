import type { NextFunction, Request, Response } from "express";
import DatabaseServices from "../../DB/db.service.js";
import { User } from "../../models/user.model.js";
import { compare, hash } from "bcrypt";
import Jwt from "jsonwebtoken";
import { EmailService } from "../../utils/email/email.service.js";
import { signUp } from "../../utils/email/template.email.js";
import { OTP } from "../../models/otp.model.js";
import Randomstring from "randomstring";

class AuthService {
  private _user = new DatabaseServices(User);
  private _emailService = new EmailService();
  private _otp = new DatabaseServices(OTP);

  // SEND OTP
  sendOTP = async (req: Request, res: Response, next: NextFunction) => {
    const { email } = req.body;

    const otp = Randomstring.generate({
      length: 5,
      charset: "numeric",
    });

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    const otpCreated = await this._otp.update(
      { email },
      {
        $set: {
          otp,
          expiresAt,
        },
      },
      { upsert: true },
    );

    if (!otpCreated) {
      return next(new Error("Failed to generate OTP", { cause: 500 }));
    }

    await this._emailService.sendEmail({
      to: email,
      subject: EmailService.subjects.ACCOUNT_VERIFICATION,
      html: signUp(otp),
    });

    return res.status(200).json({
      success: true,
      message: "OTP sent successfully",
      data: {
        otp: otpCreated.otp,
        expiresAt: otpCreated.expiresAt,
      },
    });
  };

  // REGISTER
  register = async (req: Request, res: Response, next: NextFunction) => {
    const { userName, email, password, gender, otp } = req.body;

    // Check OTP
    const otpRecord = await this._otp.findOne({
      email,
      otp,
    });

    if (!otpRecord) {
      return next(new Error("Invalid OTP", { cause: 400 }));
    }

    // Check OTP expiration
    if (otpRecord.expiresAt.getTime() <= Date.now()) {
      return next(new Error("OTP has expired", { cause: 400 }));
    }

    // Check if user already exists
    const existingUser = await this._user.findOne({ email });

    if (existingUser) {
      return next(new Error("Email already registered", { cause: 409 }));
    }

    // Hash password
    const saltRounds = Number(process.env.SALT_ROUND);

    if (!Number.isInteger(saltRounds) || saltRounds <= 0) {
      return next(
        new Error("Invalid SALT_ROUND configuration", { cause: 500 }),
      );
    }

    const hashedPassword = await hash(password, saltRounds);

    // Create user
    const user = await this._user.create({
      userName,
      email,
      password: hashedPassword,
      gender,
      isActivated: true,
    });

    // Delete used OTP
    await this._otp.deleteOne({ email });

    // Exclude password from response
    const { password: _, ...userResponse } = user.toObject();

    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      data: userResponse,
    });
  };

  // LOGIN
  login = async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;

    const user = await this._user.findOne({ email });

    // Check if user exists
    if (!user) {
      return next(new Error("Invalid Credentials", { cause: 401 }));
    }

    // Check account status
    if (user.isDeleted) {
      return next(new Error("User Deleted", { cause: 403 }));
    }

    if (user.frozen) {
      return next(new Error("Account is frozen", { cause: 403 }));
    }

    if (!user.isActivated) {
      return next(new Error("Account is not activated", { cause: 403 }));
    }

    // Compare passwords
    const isPasswordMatch = await compare(password, user.password);

    if (!isPasswordMatch) {
      return next(new Error("Invalid Credentials", { cause: 401 }));
    }

    // Generate access token
    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      return next(
        new Error("JWT_SECRET configuration is missing", { cause: 500 }),
      );
    }

    const access_token = Jwt.sign({ id: user._id }, jwtSecret, {
      expiresIn: "1h",
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token: {
        access_token,
      },
    });
  };
}

// Singleton instance
export default new AuthService();
