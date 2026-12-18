import { getSuccessReq, getErrorReq } from "../../utils/responseHelpers.js";
import { DB } from "../index.js";


//! all products

export const getCategoriesDB = async () => {
  const [result] = await DB.execute(`
      SELECT *
      FROM categories
      `);
  return getSuccessReq(result);

}


export const getUserProductsDB = async (id) => {
  const [result] = await DB.execute(`
      SELECT *
      FROM products 
      WHERE userID = ?
      
      `, [id]);
  return getSuccessReq(result);

}


export const getAllProductsDB = async (limit, cursor) => {
  const [result] = await DB.query(
    ` SELECT * FROM products
      WHERE id > ?
      ORDER BY id ASC
      LIMIT ?
    `,
    [cursor, limit]
  )
  return getSuccessReq(result)
}

export const getProductsByCategoryDB = async (limit, cursor, category) => {

  const [products] = await DB.query(
    ` SELECT * 
      FROM products
      WHERE category = ? AND id > ?
      ORDER BY id ASC
      LIMIT ?
      `,
    [category, cursor, limit]
  )
  return getSuccessReq(products)
}


//! one product





export const deleteProductOneDB = async (id) => {
  const [result] = await DB.query(`
      DELETE FROM products WHERE id = ?`,
    [id]);

  const countRemoveProducts = result.affectedRows; // 1 - good | 0 - bad


  if (countRemoveProducts == 0) return getErrorReq('failed to delete');



  //return {ok : countRemoveProducts === 1}
  return getSuccessReq(id);

}

export const editProductOneDB = async ({ name, category, price, inStock, id }) => {

  const [result] = await DB.execute(
    `UPDATE products SET name = ?, category = ?, price = ?, inStock = ? WHERE id = ?`,
    [name, category, price, inStock, id]
  )
  const countRemoveProducts = result.changedRows;

  if (countRemoveProducts == 0) return getErrorReq('not found or unchanged');


  return getSuccessReq({ name, category, price, inStock, id })

}


export const getProductOneDB = async (id) => {
  const [[result]] = await DB.query(
    'SELECT * FROM products WHERE id = ? ',
    [id]
  )
  return getSuccessReq(result)


}
export const createProductOneDB = async (product) => {
  const [{ insertId }] = await DB.execute(
    `INSERT INTO products(name, category, price, inStock, userID, imageType)
     VALUES (?, ?, ?, ?, ?, ?)
    `,
    [product.name, product.category, product.price, product.inStock, product.userID, product.imageType]
  )
  return getSuccessReq({ ...product, id: insertId })
}


export const importProducts = (products) => {
  products.forEach(p => {
    createProductOneDB(p)
  });
}