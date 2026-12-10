import { Server } from 'socket.io';
import { FRONTEND_URL } from '../config.js';
import { getIsAdmin } from '../routes/users/controller.js';

export const admins = {};
export const clients = {};

export const socketInitialization = (server) => {
  const io = new Server(server, {
    cors: { origin: FRONTEND_URL }
  })

  const sendAllAdmins = (type) => (message) => {
    const ids = Object.values(admins);

    ids.forEach((socketID) => {
      io.to(socketID).emit(type, message);
    })
  }

 
  const sendAllAdminsComplaint = sendAllAdmins('sendAllAdminsComplaint')
  const sendStatusChange = sendAllAdmins('sendStatusChange')

  

  io.on('connection', (socket) => {
    console.log('admin connected')
    let isAdmin = false;

    socket.on('connectAdmin', async(userID) => {
      isAdmin = await getIsAdmin(userID)
      
      if (isAdmin) admins[userID] = socket.id;

      setTimeout(() => {
        delete admins[userID]
        isAdmin = false
      }, 100000000) // 12 hours

    })

   

    socket.on('message', () => {
      console.log('message')
    })



    socket.on('disconnect', (message) => {
      delete admins[message]
    })
  })


  return {
    sendAllAdminsComplaint,
    sendStatusChange,
  
  }
}
