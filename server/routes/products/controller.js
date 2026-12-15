import { getSuccessReq } from "../../utils/responseHelpers.js";
import { createError } from "../../utils/createError.js";
import { getPaginatedProductsResponse } from "../../utils/pagination.js";
import {
  createProductOneDB,
  deleteProductOneDB,
  editProductOneDB,
  getCategoriesDB,
  getAllProductsDB,
  getProductOneDB,
  getProductsByCategoryDB,
  getUserProductsDB,
} from "../../dbSQL/models/products.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { deleteFile } from "../../utils/fs.js";





//! all products


export const getUserProducts = asyncHandler(async (req, res) => {

  const { id } = req.params;
  const result = await getUserProductsDB(id);
  return res.status(200).json(getSuccessReq(result.data));

});

export const getAllProducts = asyncHandler(async (req, res) => {
  let cursor = +req.query.cursor || 0;
  const limit = +req.query.limit;
  const result = await getAllProductsDB(limit + 1, cursor);

  return res.status(200).json(getSuccessReq(getPaginatedProductsResponse(result.data, limit)));
});

export const getProductsByCategory = asyncHandler(async (req, res) => {
  const cursor = +req.query.cursor || 0;
  const limit = +req.query.limit;
  const category = req.query.category;
  const result = await getProductsByCategoryDB(limit + 1, cursor, category);

  return res.status(200).json(getSuccessReq(getPaginatedProductsResponse(result.data, limit)));
});

//! one product

export const getProductOne = asyncHandler(async (req, res) => {
  const id = req.params.id;
  const result = await getProductOneDB(id);

  return res.status(200).json(getSuccessReq(result.data));
});

export const editProductOne = asyncHandler(async (req, res) => {
  const result = await editProductOneDB({ ...req.body, id: req.params.id });
  if (!result.ok) throw createError(500, result.e);
  return res.status(200).json(getSuccessReq(result.data));
});

export const getCategories = asyncHandler(async (req, res) => {
  const result = await getCategoriesDB();
  if (!result.ok) throw createError(500, result.e);
  return res.status(200).json(getSuccessReq(result.data));
});

export const createProductOne = asyncHandler(async (req, res) => {

  const productData = req.body;

  const result = await createProductOneDB({ ...productData });
  return res.status(201).json(getSuccessReq(result.data));
});


export const deleteProductOne = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { imageType } = req.body;
  console.log(imageType);

  if (imageType !== null) await deleteFile('uploads', `${id}.${imageType}`);
  const result = await deleteProductOneDB(+id);
  
  if (!result.ok) throw createError(500, result.e);
  return res.status(200).json(getSuccessReq(result.data));
})