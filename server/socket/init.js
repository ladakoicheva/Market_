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


  io.on('connection', (socket) => {
    console.log('admin connected')
    socket.on('connectAdmin', (message) => {
      admins[message] = socket.id;

      
    })


    socket.on('message', () => {
      console.log('message')
    })



    socket.on('disconnect', (message) => {
      delete admins[message]
    })
  })


  return {
    sendAllAdminsComplaint
  }
}
