import { Server } from 'socket.io'
import { FRONTEND_URL } from '../config.js'

export const admins = {
};

export const socketInitialization = (server) => {
  const io = new Server(server, {
    cors: { origin: FRONTEND_URL }
  })





  const sendAllAdminsComplaint = (complaint) => {
    const ids = Object.values(admins);

    ids.forEach((socketID) => {
      io.to(socketID).emit('sendAllAdminsComplaint', complaint)
    })

    console.log('complaints were sent to admins');
  }

  const sendStatusChange = (message) => {
    const ids = Object.values(admins);

    ids.forEach((socketID) => {
      io.to(socketID).emit('sendStatusChange', message);
    })

  }

  io.on('connection', (socket) => {
    console.log('admin connected')
    socket.on('connectAdmin', (userID) => {
      admins[userID] = socket.id;

      setTimeout(() => {
        delete admins[userID]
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
    sendStatusChange
  }
}
