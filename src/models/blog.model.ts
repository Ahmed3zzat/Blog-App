import { model, Schema, Types } from "mongoose";
import type { IUser } from "./user.model.js";

export interface IBlog {
  title: string;
  content: string;
  author: Types.ObjectId|IUser;
  image?: string;
  tags: string[];
  isPublished: boolean;
  publishedAt?: Date;
}

const blogSchema = new Schema<IBlog>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 150,
    },

    content: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
    },

    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    image: {
      type: String,
      trim: true,
    },

    tags: {
      type: [String],
      default: [],
    },

    isPublished: {
      type: Boolean,
      default: false,
    },

    publishedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);


// Indexes
blogSchema.index({ title: "text", content: "text" });
blogSchema.index({ author: 1 });
blogSchema.index({ isPublished: 1, publishedAt: -1 });

export const Blog = model<IBlog>("Blog", blogSchema);
