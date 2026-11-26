import { DB } from '../index.js'
import { getSuccessReq} from "../../utils/responseHelpers.js"

//! one
export const createComplaintDB = async (complaint) => {
  const [{ insertId }] = await DB.execute(
    `INSERT INTO complaints(text, productID, userID)
     VALUES (?, ?, ?)
    `,
    [complaint.text, complaint.productID, complaint.userID]
  )
  return getSuccessReq({ ...complaint, id: insertId })
}

//! all

export const getComplaintsDB = async () => {
  const [result] = await DB.query(
    `
    SELECT complaints *,
      JSON_OBJECT(
        'id', users.id,
        'name', users.name,
        'email', users.email
      ) AS user,
      JSON_OBJECT(
        'name', products.name,
        'imageType', products.imageType,
        'price', products.price
      ) AS product
    FROM complaints
    JOIN users ON complaints.userID = users.id
    JOIN products ON complaints.productID = products.id
    `
  )
  return getSuccessReq(result)
}



//  CREATE TABLE IF NOT EXISTS complaints(
//    text VARCHAR(255) NOT NULL,
//    id VARCHAR(255) NOT NULL,
//    productId VARCHAR(255) NOT NULL,
//    status ENUM('NEW', 'IN_PROGRESS', 'DONE')
