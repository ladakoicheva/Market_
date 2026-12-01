import { getSuccessReq } from "../../utils/responseHelpers.js";
import { getAllProductsForSearchDB, getProductsByCategoryForSearchDB } from "../../dbSQL/models/search.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { createError } from "../../utils/createError.js";
import { getPaginatedProductsResponse } from "../../utils/pagination.js";



export const getProductsByCategoryForSearch = asyncHandler(async (req, res) => {

  const limit = +req.query.limit; //10
  let cursor = +req.query.cursor || 0;
  const word = req.query.search;
  const category = req.query.category;

  const result = await getProductsByCategoryForSearchDB({ limit: limit + 1, word, cursor, category });
  if (!result.ok) throw createError(500, result.e)



  return res.status(200).json(getSuccessReq(
    getPaginatedProductsResponse(result.data, limit)
  ));

})

export const getAllProductsForSearch = asyncHandler(async (req, res) => {

  const limit = +req.query.limit; //10
  let cursor = +req.query.cursor || 0;
  const word = req.query.search;

  const result = await getAllProductsForSearchDB({ limit: limit + 1, word, cursor });
  if (!result.ok) throw createError(500, result.e)


  return res.status(200).json(getSuccessReq(
  getPaginatedProductsResponse(result.data, limit)
  ));


})
