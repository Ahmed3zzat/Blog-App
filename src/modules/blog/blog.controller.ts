
import { Router } from "express";
import { validation } from "../../middleware/validation.middleware.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

import {
  createBlogSchema,
  updateBlogSchema,
  getBlogSchema,
  deleteBlogSchema,
  getBlogsSchema,
  updatePublishSchema,
} from "./blog.validation.js";
import BlogService from "./blog.service.js";
import { isAuthentication } from "../../middleware/authentication.middleware.js";

const router = Router();

// Create Blog
router.post(
  "/",
  isAuthentication(),
  validation(createBlogSchema),
  asyncHandler(BlogService.createBlog),
);

// Get All Blogs
router.get(
  "/",
  validation(getBlogsSchema),
  asyncHandler(BlogService.getAllBlogs),
);

// Get Blog By ID
router.get(
  "/:blogId",
  validation(getBlogSchema),
  asyncHandler(BlogService.getBlogById),
);

// Update Blog
router.patch(
  "/:blogId",
  isAuthentication(),
  validation(getBlogSchema),
  validation(updateBlogSchema),
  asyncHandler(BlogService.updateBlog),
);

// Delete Blog
router.delete(
  "/:blogId",
  isAuthentication(),
  validation(deleteBlogSchema),
  asyncHandler(BlogService.deleteBlog),
);

 // Update Blog Publish Status
router.put(
  "/:blogId/publish",
  isAuthentication(),
  validation(updatePublishSchema),
  asyncHandler(BlogService.updatePublish),
);

export default router;
