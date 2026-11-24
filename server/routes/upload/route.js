import { Router } from "express";
import express from 'express'
import { uploadFile } from "./controller.js";

export const uploadRouter = Router(); // up/

uploadRouter.post('/upload',
  express.raw({type : 'image/*'}),
  uploadFile
);


//png jpg webp 