import { Server } from 'socket.io';
import { FRONTEND_URL } from '../config.js';
import { getUserRole } from '../routes/users/controller.js';

export const admins = {};
export const clients = {};
export const salers = {};

const checkAndConnectUser = (userID, socketID, role) => {
  const collection = role === 'admin'
    ? admins
    : role === 'seller'
      ? salers
      : clients

  collection[userID] = socketID;

  setInterval(() => {
    delete collection[userID]
  }, 100000)

}


export const socketInitialization = (server) => {
  const io = new Server(server, {
    cors: { origin: FRONTEND_URL }
  })

  const sendAllAdmins = (type) => (message) => {
    const ids = Object.values(admins);
    console.log('changd status')
    ids.forEach((socketID) => {
      io.to(socketID).emit(type, message);
    })
  }
  const sendOneUser = (type) => (userID, message, role = 'client') => {
    const collection = role === 'seller' ?  salers : clients;
    const clientID = collection[userID]
    io.to(clientID).emit(type, message);
  }

  // const sendOneUser = (type) => (userID, message) => {
  //   const clientID = clients[userID]
  //   io.to(clientID).emit(type, message);
  // }


  const sendAllAdminsComplaint = sendAllAdmins('sendAllAdminsComplaint')
  const sendStatusChange = sendAllAdmins('sendStatusChange')
  const sendAdminsMessage = sendAllAdmins('sendAdminsMessage')
  const sendClientMessage = sendOneUser('sendClientMessage')



  io.on('connection', (socket) => {
    console.log('admin connected')
    // let isAdmin = false;

    socket.on('connectAdmin', async (userID) => {
      // save user
      const role = await getUserRole(userID)
      checkAndConnectUser(userID, socket.id, role)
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
    sendClientMessage,
    sendAdminsMessage

  }
}
