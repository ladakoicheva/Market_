import { DB } from "../index.js";
import { getSuccessReq } from "../../utils/responseHelpers";

// CREATE TABLE IF NOT EXISTS messagesForClients(
//   message VARCHAR(255) NOT NULL,
//   id INT AUTO_INCREMENT PRIMARY KEY,
//   complaintID INT NOT NULL,
//   userID INT NOT NULL,
//   date BIGINT NOT NULL,
//   isAdmin BOOLEAN


//     FOREIGN KEY(complaintID) REFERENCES complaints(id),


export const createMessageClient = async ({message,complaintID,userID,date,isAdmin}) => {
  const [{ insertId}] = await DB.execute(
    `INSERT INTO messagesForClients(message,complaintID,userID,date,isAdmin)
     VALUES (?, ?, ?, ?, ?)
    `,
    [message, complaintID, userID, date, isAdmin]
  )
  return getSuccessReq(insertId)
}

export const getMessagesClient = async (complaintID) => {
  const [res] = await DB.execute(
    `
    SELECT * FROM messagesForClients WHERE complaintID = ?
    `,
    [complaintID]
  )
  return getSuccessReq(res)
}