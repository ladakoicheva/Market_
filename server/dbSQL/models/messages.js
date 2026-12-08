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


export const createMessageClientDB = async ({ message, complaintID, userID, date, isAdmin }) => {
  const data = { message, complaintID, userID, date, isAdmin }
  const [{ insertId }] = await DB.execute(
    `INSERT INTO messagesForClients(message,complaintID,userID,date,isAdmin)
     VALUES (?, ?, ?, ?, ?)
    `,
    [message, complaintID, userID, date, isAdmin]
  )
  
  return getSuccessReq({ ...data, id: insertId })

}

export const getChatClientDB = async (complaintID) => {
  const [res] = await DB.execute(
    `SELECT * FROM messagesForClients WHERE complaintID = ?`,
    [complaintID]
  )
  return getSuccessReq(res)
}//один чат






// export const getMessagesClientDB = async (userID) => {
//   const [res] = await DB.execute(
//     `SELECT * FROM messagesForClients WHERE userID = ?`,
//     [userID]
//   )
//   return getSuccessReq(res)
// }//все сообщ клиента


// {
//   message: "Спасибо, буду ждать решения",
//     complaintID: 1,
//       userID: 1,
//         date: Date.now(),
//           isAdmin: false
// },