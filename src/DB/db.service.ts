import type { Model, QueryFilter, UpdateQuery } from "mongoose";

class DatabaseServices<TDocument> {
  constructor(private _model: Model<TDocument>) {}

  // CREATE
  async create(data: Partial<TDocument>) {
    return this._model.create(data);
  }

  // FIND ALL
  async findAll(
    filter: QueryFilter<TDocument>,
    populate?: any,
    select?: any,
    options?: {
      skip?: number;
      limit?: number;
      sort?: any;
    },
  ) {
    let query = this._model.find(filter);

    if (select) query = query.select(select);
    if (populate) query = query.populate(populate);
    if (options?.skip !== undefined) query = query.skip(options.skip);
    if (options?.limit !== undefined) query = query.limit(options.limit);
    if (options?.sort) query = query.sort(options.sort);

    return query.exec();
  }

  // FIND ONE
  async findOne(filter: QueryFilter<TDocument>, populate?: any, select?: any) {
    let query = this._model.findOne(filter);

    if (select) query = query.select(select);
    if (populate) query = query.populate(populate);

    return query.exec();
  }

  // FIND BY ID
  async findById(id: string, populate?: any, select?: any) {
    let query = this._model.findById(id);

    if (select) query = query.select(select);
    if (populate) query = query.populate(populate);

    return query.exec();
  }

  // UPDATE (Find One And Update)
  async update(
    filter: QueryFilter<TDocument>,
    updateData: UpdateQuery<TDocument>,
    options: { upsert?: boolean } = {},
    populate?: any,
  ) {
    let query = this._model.findOneAndUpdate(filter, updateData, {
      new: true,
      runValidators: true,
      ...options,
    });
    if (populate) query = query.populate(populate);
    return query.exec();
  }

  // UPDATE BY ID
  async updateById(id: string, updateData: UpdateQuery<TDocument>) {
    return this._model.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });
  }

  // DELETE ONE
  async deleteOne(filter: QueryFilter<TDocument>) {
    return this._model.deleteOne(filter);
  }

  // DELETE MANY
  async deleteMany(filter: QueryFilter<TDocument>) {
    return this._model.deleteMany(filter);
  }

  // DELETE BY ID
  async deleteById(id: string) {
    return this._model.findByIdAndDelete(id);
  }

  // COUNT DOCUMENTS
  async countDocuments(filter: QueryFilter<TDocument>) {
    return this._model.countDocuments(filter).exec();
  }
}

export default DatabaseServices;
