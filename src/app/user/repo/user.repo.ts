import { IUser } from "../../../lib/interface/user.interface";
import { AbstractRepository } from "../../../lib/db/abstract.repository";
import { User } from "../model/user.model";
import { Types } from "mongoose";
class userRepo extends AbstractRepository<IUser> {
    constructor() {
        super(User);
    }
    async findByEmail(email: string){
        return User.findOne({ email });
    }
}
//singleton
export default new userRepo();