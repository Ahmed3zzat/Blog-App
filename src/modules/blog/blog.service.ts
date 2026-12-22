import type { NextFunction, Request, Response } from "express";
import DatabaseServices from "../../DB/db.service.js";
import { Blog, type IBlog } from "../../models/blog.model.js";

class BlogService {
  private _Blog = new DatabaseServices<IBlog>(Blog);

  // CREATE BLOG
  createBlog = async (req: Request, res: Response, next: NextFunction) => {
    const { title, content, image, tags } = req.body;

    const blog = await this._Blog.create({
      title,
      content,
      image,
      tags,
      author: req.user!._id,
    });

    return res.status(201).json({
      success: true,
      message: "Blog created successfully",
      data: blog,
    });
  };

  // GET ALL BLOGS
  getAllBlogs = async (req: Request, res: Response, next: NextFunction) => {
    const { page = 1, limit = 10, search, tag, author } = req.query;

    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    const filter: any = {
      isPublished: true,
    };

    if (search) {
      filter.$text = { $search: String(search) };
    }

    if (tag) {
      filter.tags = String(tag);
    }

    if (author) {
      filter.author = String(author);
    }

    const totalBlogs = await this._Blog.countDocuments(filter);

    const blogs = await this._Blog.findAll(filter, "author", "-__v", {
      skip: (pageNumber - 1) * limitNumber,
      limit: limitNumber,
      sort: { createdAt: -1 },
    });

    return res.status(200).json({
      success: true,
      pagination: {
        totalBlogs,
        currentPage: pageNumber,
        totalPages: Math.ceil(totalBlogs / limitNumber),
        limit: limitNumber,
      },
      results: blogs.length,
      data: blogs,
    });
  };

  // GET BLOG BY ID
  getBlogById = async (req: Request, res: Response, next: NextFunction) => {
    const { blogId } = req.params;

    const blog = await this._Blog.findOne(
      { _id: blogId, isPublished: true },
      "author",
      "-__v",
    );

    if (!blog) {
      return next(new Error("Blog not found", { cause: 404 }));
    }

    return res.status(200).json({
      success: true,
      data: blog,
    });
  };

  // UPDATE BLOG
  updateBlog = async (req: Request, res: Response, next: NextFunction) => {
    const { blogId } = req.params;

    const blog = await this._Blog.findOne({ _id: blogId });

    if (!blog) {
      return next(new Error("Blog not found", { cause: 404 }));
    }

    if (blog.author.toString() !== req.user!._id.toString()) {
      return next(
        new Error("You are not allowed to update this blog", { cause: 403 }),
      );
    }

    const updatedBlog = await this._Blog.updateById(blogId as string, {
      $set: req.body,
    });

    return res.status(200).json({
      success: true,
      message: "Blog updated successfully",
      data: updatedBlog,
    });
  };

  // DELETE BLOG
  deleteBlog = async (req: Request, res: Response, next: NextFunction) => {
    const { blogId } = req.params;

    const blog = await this._Blog.findOne({ _id: blogId });

    if (!blog) {
      return next(new Error("Blog not found", { cause: 404 }));
    }

    if (blog.author.toString() !== req.user!._id.toString()) {
      return next(
        new Error("You are not allowed to delete this blog", { cause: 403 }),
      );
    }

    await this._Blog.deleteById(blogId as string);

    return res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
    });
  };

  // Update Blog Publish Status
  updatePublish = async (req: Request, res: Response, next: NextFunction) => {
    const { blogId } = req.params;

    const blog = await this._Blog.findById(blogId as string);

    if (!blog) {
      return next(new Error("Blog not found", { cause: 404 }));
    }

    // Check Blog Ownership
    if (blog.author.toString() !== req.user!._id.toString()) {
      return next(
        new Error("You are not allowed to publish this blog", {
          cause: 403,
        }),
      );
    }

    // Check if already published
    if (blog.isPublished) {
      return next(new Error("Blog is already published", { cause: 400 }));
    }

    // Publish Blog
    const updatedBlog = await this._Blog.update(
      { _id: blogId },
      {
        $set: {
          isPublished: true,
          publishedAt: new Date(),
        },
      },
      {},
      "author"
    );

    return res.status(200).json({
      success: true,
      message: "Blog published successfully",
      data: updatedBlog,
    });
  };
}

// Singleton instance
export default new BlogService();
