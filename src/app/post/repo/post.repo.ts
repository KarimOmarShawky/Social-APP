import {IPost} from "../../../lib/interface/post.interface";
import { AbstractRepository } from "../../../lib/db/abstract.repository";
import {Post} from "../model/post.model"
class postRepository extends AbstractRepository<IPost> {
    constructor(){
        super(Post)
    }

}
//singleton
export default new postRepository();