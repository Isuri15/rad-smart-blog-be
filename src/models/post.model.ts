import mongoose, { Document, Schema } from 'mongoose';

export interface Ipost extends Document {
    _id: mongoose.Types.ObjectId;
    title: string;
    content: string;
    author: mongoose.Types.ObjectId;
    imageURL?: string;
    tags?: string[];
    createdAt?: Date;
    updatedAt?: Date;
}

const PostSchema = new mongoose.Schema<Ipost>(
    {
        title: { type: String, required: true },
        content: { type: String, required: true },
        author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        imageURL: { type: String },
        tags: { type: [String] },
    },
    {
        timestamps: true,
    }
)

export const Post = mongoose.model<Ipost>('Post', PostSchema);