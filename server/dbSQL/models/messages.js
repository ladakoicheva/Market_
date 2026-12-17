import { DB } from "../index.js";
import { getSuccessReq } from "../../utils/responseHelpers.js";

// CREATE TABLE IF NOT EXISTS messagesForClients(
//   message VARCHAR(255) NOT NULL,
//   id INT AUTO_INCREMENT PRIMARY KEY,
//   complaintID INT NOT NULL,
//   userID INT NOT NULL,
//   date BIGINT NOT NULL,
//   isAdmin BOOLEAN


//     FOREIGN KEY(complaintID) REFERENCES complaints(id),


export const createMessageClientDB = async ({ message, complaintID, userID, date, isAdmin, type }) => {
  const data = { message, complaintID, userID, date, isAdmin ,type}
  const [{ insertId }] = await DB.execute(
    `INSERT INTO messages(message,complaintID,userID,date,isAdmin,type)
     VALUES (?, ?, ?, ?, ?, ?)
    `,
    [message, complaintID, userID, date, isAdmin, type]
  )

  return getSuccessReq({ ...data, id: insertId })

}

export const getChatClientDB = async (complaintID, type) => {
  const [res] = await DB.execute(
    `SELECT * FROM messages WHERE complaintID = ? AND type = ?`,
    [complaintID,type]
  )
  return getSuccessReq(res)
}//один чат






