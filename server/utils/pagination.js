export const getPaginatedProductsResponse = (products, limit) => {
  
  const isNext = products.length > limit;
  const productsData = products.slice(0, limit);

  const cursor = isNext ? productsData[productsData.length - 1].id : 0;

  return {
    cursor,
    products: productsData,
    isNext
  };
}
