
import { model, Schema } from "mongoose";

export enum Gender {
  Male = "male",
  Female = "female",
}

export interface IUser {
  userName: string;
  email: string;
  password: string;
  gender: Gender;
  isDeleted: boolean;
  frozen: boolean;
  isActivated: boolean;
}

// Schema
const userSchema = new Schema<IUser>(
  {
    userName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },

    gender: {
      type: String,
      enum: Gender,
    },

    password: {
      type: String,
      required: true,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },

    frozen: {
      type: Boolean,
      default: false,
    },

    isActivated: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

// Model
export const User = model<IUser>("User", userSchema);
