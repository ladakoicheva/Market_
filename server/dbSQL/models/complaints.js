import { DB } from '../index.js'
import { getSuccessReq } from "../../utils/responseHelpers.js"
import { getErrorReq } from '../../utils/responseHelpers.js'


//  CREATE TABLE IF NOT EXISTS complaints(
//    text VARCHAR(255) NOT NULL,
//    id INT AUTO_INCREMENT PRIMARY KEY,
//    userID INT NOT NULL,
//    productID INT NOT NULL,
//    status ENUM('NEW', 'IN_PROGRESS', 'DONE') DEFAULT 'NEW',

//    FOREIGN KEY(userID) REFERENCES users(id),
//    FOREIGN KEY(productID) REFERENCES products(id)


//! one
export const createComplaintDB = async (complaint) => {
  const [{ insertId }] = await DB.execute(
    `INSERT INTO complaints(text, productID, userID)
     VALUES (?, ?, ?)
    `,
    [complaint.text, complaint.productID, complaint.userID]
  )
  return getSuccessReq({ ...complaint, id: insertId, status: "NEW" })
}

export const changeStatusComplaintDB = async (id, status) => {
  const [ result ] = await DB.execute(
    `UPDATE complaints SET status = ? WHERE id = ? `,
    [status, id]
  )

  if (result.affectedRows == 0) getErrorReq('not found or unchanged');

  return getSuccessReq();
}

//! all

export const getComplaintsDB = async () => {
  const [result] = await DB.query(
    `
    SELECT complaints.*,
      JSON_OBJECT(
        'id', users.id,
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
    ORDER BY id ASC
    `
  )
  return getSuccessReq(result)
}





//  CREATE TABLE IF NOT EXISTS complaints(
//    text VARCHAR(255) NOT NULL,
//    id VARCHAR(255) NOT NULL,
//    productId VARCHAR(255) NOT NULL,
//    status ENUM('NEW', 'IN_PROGRESS', 'DONE')
