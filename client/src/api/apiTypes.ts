import type { productI } from "../features/product/types";

export type typeReq = 'POST' | 'GET' | 'DELETE' | 'PATCH';
export type typeResponseGood<A> = { ok: true; data: A };
export type typeResponseBad = { ok: false; e?: string };
export type typeResponseAPI<T> = typeResponseGood<T> | typeResponseBad;
export type searchResult<T = productI> = { products: T[], index: number, isNext: boolean, currentPage: number } 
export type complaint = {
  text: string,
  id: number,
  userID: number,
  productID: number,
  status:complaintStatusE
}
export enum complaintStatusE{
  NEW = "NEW",
  IN_PROGRESS = "IN_PROGRESS",
  DONE = "DONE",
}
  //       text VARCHAR(255) NOT NULL,
  // id INT AUTO_INCREMENT PRIMARY KEY,
  //   userID INT NOT NULL,
  //     productID INT NOT NULL,
  //       status ENUM('NEW', 'IN_PROGRESS', 'DONE') DEFAULT 'NEW',

  //         FOREIGN KEY(userID) REFERENCES users(id),
  //           FOREIGN KEY(productID) REFERENCES products(id)
        
  //   )
