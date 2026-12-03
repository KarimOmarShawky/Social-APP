import {Types , Model , QueryFilter,QueryOptions} from "mongoose";
export abstract class AbstractRepository <T> {
    protected constructor(private readonly model: Model<T>) {}
        async create(data: T) {
            return  this.model.create(data);
        }
        async update(filter:QueryFilter<T>, newData: Partial<T>, options:QueryOptions<T> ) {
            // Implementation for updating a user
            return this.model.findByIdAndUpdate(filter, newData, options);
        }
        async delete(id: Types.ObjectId) {
            // Implementation for deleting a user
            return this.model.findByIdAndDelete({_id:id});
        }
        async getOne(filter: QueryFilter<T>) {
            return this.model.findOne(filter);
        }
    }

