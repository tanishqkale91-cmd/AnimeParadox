import type { Request, Response, NextFunction } from "express"
const asyncHandler = (requestHandler:Function) => {
   return (req:unknown,res:unknown,next:unknown) => {
        Promise.resolve(requestHandler(req,res,next)).catch((err) => next(err)) 
    }
}

export default asyncHandler
