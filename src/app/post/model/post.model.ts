import {IPost} from "../../../lib/interface/post.interface";
import {Schema, model} from "mongoose"
const schema = new Schema<IPost>({
    content: {
        type: String,
        required: true,
        trim: true,
        minLength:3,
        maxLength:200
    },
    userId:{
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    commentsCount:{
        type: Number,
        default: 0,

    },
    reactionsCount:{
        type: Number,
        default: 0,
    }
})
export const Post = model('Post' , schema);