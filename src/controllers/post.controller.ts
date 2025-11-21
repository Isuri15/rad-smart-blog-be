// create post 
// get all post 
// get my post

import { Request, Response } from "express"
import { AuthRequest } from "../middleware/auth"
import cloudinary from "../config/cloudinary"
import { Post } from "../models/post.model"

//api/v1/post/create
export const createPost = async (req: AuthRequest, res: Response) => {

    // req.user
    // req.user.roles // logged in user roles
    // req.user.sub // logged in user id

    // const {title, content, tags} = req.body
    // console.log(req.user)
 
    // req.user.sub // logged in user id 

    // if (req.file) {

    //     await new Promise((resole, reject) => {
    //         cloudinary.uploader.upload_stream(
    //             { floder : "posts" },
    //             (error, result) => {
    //                 if (error) {
    //                     return reject(error)
    //                 }
    //                 resole(result)
    //             }
    //         )
    //         upload_stream.end(req.file?.buffer)
    //     })

    //     imageURL = result.secure_url

        //you need save image to cloudinary
        // ang get URL

        // req.file?.buffer // multer file buffer
    

    // const newPost = new Post ({
    //     title,
    //     content,
    //     tags: tags.split(","),
    //     imageURL,
    //     author: req.user.sub
    // })
    // await newPost.save()
    //save post to mongoDB

//     res.send(req.user)

// }

try {
        const {title, content, tags} = req.body
        let imageURL = ""

        const result: any = await new Promise<any>((resolve,reject) =>{
            const uploadStream = cloudinary.uploader.upload_stream({folder:"posts"}, (error, result) => {
                if (error) {
                    console.error("Cloudinary upload error:", error)
                    return reject(error)
                }
                console.log("Cloudinary upload result:", result)
                resolve(result)// success return
            })

            uploadStream.end(req.file?.buffer)
        })

        imageURL = result?.secure_url

        const newPost = new Post({
            title,
            content,
            tags : (tags || "").split(',').filter(Boolean),
            image: imageURL,
            author: req.user?.sub
        })

        await newPost.save()

        res.status(201).json({ message: 'Post created successfully', post: newPost })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: 'Internal server error' })
    }
}



//api/v1/post/
export const getAllPost = async (req: Request, res: Response) => {
  //  try{
        //pagination
        // const { page, limit } = req.query
        // console.log(page ,  limit)

    //     const page = parseInt(req.query.page as string) | 1
    //     const limit = parseInt(req.query.limit as string) | 10
    //     const skip = (page - 1) * limit

    //    const posts = await Post.find()
    //     .populate("author" , "firstname email")
    //     .sort({createdAt: -1 })
    //     .skip(skip)
    //     .limit(limit)

    //     const total = await Post.countDocuments()
    //     res.status(200).json({
    //         message: "Posts data",
    //         data: posts,
    //         totalPages:Math.ceil(total / limit),
    //         totalCount: total,
    //         page
    //     })

    // }catch (err){
    //     console.log(err)
    //     res.status(500).json({massage: "Falied to fetch posts"})
    // }

    try {

        const page = parseInt(req.query.page as string) || 1
        const limit = parseInt(req.query.limit as string) || 10
        const skip = (page - 1) * limit

        const posts = await Post.find().populate('author', 'email').sort({ createdAt: -1 }).skip(skip).limit(limit)

        const total = await Post.countDocuments()
       res.status(200).json({message:"posted data",
         posts: posts, 
         totalPages: Math.ceil(total/limit),
         totalCount: total   ,
         page
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: 'Internal server error' })
    }
}


// api/v1/post/me
export const getMyPost = async (req: AuthRequest, res: Response) => {

    try {

        const page = parseInt(req.query.page as string) || 1
        const limit = parseInt(req.query.limit as string) || 10
        const skip = (page - 1) * limit

        const posts = await Post.find({ author: req.user?.sub }).sort({ createdAt: -1 }).skip(skip).limit(limit)

        const total = await Post.countDocuments({ author: req.user?.sub })
       res.status(200).json({message:"posted data",
         posts: posts, 
         totalPages: Math.ceil(total/limit),
         totalCount: total   ,
         page
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: 'Internal server error' })
    }
    // try {
    //     const userId = req.user.sub

    //     const page = parseInt(req.query.page as string) || 1
    //     const limit = parseInt(req.query.limit as string) || 10
    //     const skip = (page - 1) * limit

    //     const myPosts = await Post.find({ author: userId })
    //         .populate("author", "firstname email") 
    //         .sort({ createdAt: -1 })
    //         .skip(skip)
    //         .limit(limit)

    //     const total = await Post.countDocuments({ author: userId })

    //     res.status(200).json({
    //         message: "My Posts",
    //         data: myPosts,
    //         totalPages: Math.ceil(total / limit),
    //         totalCount: total
    //     })
    // } catch (error) {
    //     console.error(error)
    //     res.status(500).json({ message: "Failed to fetch your posts" })
    // }
}

