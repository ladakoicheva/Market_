import { setFile } from "../../utils/fs.js";
import { getSuccessReq } from "../../utils/responseHelpers.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { createError } from "../../utils/createError.js";

export const uploadFile = asyncHandler(async (req, res) => {
  const id = Date.now();
  const data = req.body;
  const ext = req.headers['content-type'].split('/')[1];
  console.log(req.headers['content-type']);
  const filename = id + '.' + ext;
  

  const response = await setFile(data, 'uploads', filename);
  if (!response.ok) throw createError(500, response.e);
  
  const fileUrl = `/uploads/${filename}`;
  return res.status(200).json(getSuccessReq(fileUrl ));
});
