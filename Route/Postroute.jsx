import express from 'express'


import { PostCreate, PostGet, PostGetbyId, PostdeletebyId, PostupdatebyId } from "../Controller/PostController"

const postRouter = express.Router();


postRouter.post('/create', PostCreate)
postRouter.get('/get', PostGet)
postRouter.get('/getById/:id', PostGetbyId )
postRouter.delete('/deleteById/:id', PostdeletebyId )
postRouter.put('/updateById/:id', PostupdatebyId )

export default postRouter;