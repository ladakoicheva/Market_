import mysql from 'mysql2/promise';
import { DB, config } from './index.js';



export const initDatabase = async () => {
  const connect = await mysql.createConnection(config)

  try {
    await connect.query(`
      CREATE DATABASE IF NOT EXISTS marketpalce
      `)
  } catch (e) {
    console.log(e);
  } finally {
    await connect.end();
  }


  await DB.query(`
      CREATE TABLE IF NOT EXISTS users (
      email VARCHAR(255) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      id INT AUTO_INCREMENT PRIMARY KEY,
      role ENUM('user', 'admin', 'client', 'seller')
      )
    `)



  // await DB.query(` DROP TABLE  IF EXISTS history `)

  //   // {
  //   "date": "",
  //     "userID": 2,
  //       "products": [
  //         {
  //           "name": "",
  //           "price": 200,
  //           "count": 2,
  //           "id": ""
  //         }
  //       ]
  // }




  await DB.query(`
      CREATE TABLE IF NOT EXISTS categories (
      text ENUM('electronics', 'clouthing', 'food') UNIQUE
      )
    `)


  // await DB.query(`
  //   INSERT INTO categories(text)
  //    VALUES('clouthing')
  // `)




  await DB.query(`
      CREATE TABLE IF NOT EXISTS products (
      name VARCHAR(255) NOT NULL,
      imageType  ENUM('jpeg', 'webp', 'png', 'jpg' ) DEFAULT NULL,
      category VARCHAR(255) NOT NULL,
      price DECIMAL(10, 2) NOT NULL,
      inStock BOOLEAN NOT NULL,
      id INT AUTO_INCREMENT PRIMARY KEY,
      userID INT NOT NULL,
      CONSTRAINT fk_user_products
        FOREIGN KEY (userID) REFERENCES users(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
      )
    `)


  await DB.query(`
        CREATE TABLE IF NOT EXISTS complaints (
        text VARCHAR(255) NOT NULL,
        id INT AUTO_INCREMENT PRIMARY KEY,
        userID INT NOT NULL,
        productID INT NOT NULL,
        status ENUM('NEW', 'IN_PROGRESS', 'DONE') DEFAULT 'NEW',
        
        FOREIGN KEY (userID) REFERENCES users(id),
        FOREIGN KEY (productID) REFERENCES products(id)
        
    )
      `)

  await DB.query(`
        CREATE TABLE IF NOT EXISTS messagesForClients (
        message VARCHAR(255) NOT NULL,
        id INT AUTO_INCREMENT PRIMARY KEY,
        complaintID INT NOT NULL,
        userID INT NOT NULL,
        date BIGINT NOT NULL,
        isAdmin BOOLEAN
     

        FOREIGN KEY (complaintID) REFERENCES complaints(id),
        
    )
      `)
  
  await DB.query(`
        CREATE TABLE IF NOT EXISTS messagesForSellers (
        
        message VARCHAR(255) NOT NULL,
        id INT AUTO_INCREMENT PRIMARY KEY,
        complaintID INT NOT NULL,
        userID INT NOT NULL,
        date BIGINT NOT NULL,
        isAdmin BOOLEAN
     
    
        FOREIGN KEY (complaintID) REFERENCES complaints(id),
        
    )
      `)
  
  await DB.query(`
        CREATE TABLE IF NOT EXISTS messagesForAdmins (
        message VARCHAR(255) NOT NULL,
        id INT AUTO_INCREMENT PRIMARY KEY,
        complaintID INT NOT NULL,
        userID INT NOT NULL,
        date BIGINT NOT NULL,
    
        FOREIGN KEY (complaintID) REFERENCES complaints(id),
        
    )
      `)


  console.log('create table and db')




}






table users 
table conplains
/*


 */
