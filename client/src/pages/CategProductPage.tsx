import {  useMemo,  } from 'react'
import { getProductsByCategory } from '../api/products';
import { getProductsByCategoryForSearch } from '../api/search';
import { Button } from '@/components/ui/button';
import { useParams } from 'react-router';
import { useProducts } from '../hooks/useProducts/useProducts';
import type { productI } from '../redux/product/types';
import ProductCardCopy from '@/components/ProductCardCopy/ProductCardCopy';
import ProductsGrid from '@/components/ProductsGrid';



export default function CategProductPage() {
  // const [search, setSearch] = useState('');
  const { categ } = useParams();




  const { 
    products  : { items }   ,
     getNext,
    isMore,
    deleteProduct
    
  } = useProducts< productI>({
    getProductsAll: getProductsByCategory,
    getProductsSearch: getProductsByCategoryForSearch,
    category: categ,
    // startSearch:searchValue!,

    
  });
  



  const cards = useMemo(() => {
    const products = items ;
      return  products.map((p,index) => <ProductCardCopy product={p} key={index} deleteItem={deleteProduct}  />)
    }, [items])
  
  
  
  return (
    <>
      <h1>{categ}</h1>

      <ProductsGrid>{cards}</ProductsGrid>
      {isMore && <Button  onClick={getNext} />}
  </>
  )
}
