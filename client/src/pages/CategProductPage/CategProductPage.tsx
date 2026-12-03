import {  useMemo,  } from 'react'
import { getProductsByCategory } from '../../api/products';
import { getProductsByCategoryForSearch } from '../../api/search';
import gridStyles from '../AllProductPage/AllProductPage.module.css'
import ShowMoreButton from '../../components/ShowMoreButton/ShowMoreButton';
import { useParams } from 'react-router';
import { useProducts } from '../../hooks/useProducts/useProducts';
import type { productI } from '../../features/product/types';
import ProductCardCopy from '@/components/ProductCardCopy/ProductCardCopy';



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
  

  // const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const v = e.target.value;
   
  //   setSearch(v);
  //   getProductsBySearchDB(v)

  
  // };
  
  


  const cards = useMemo(() => {
    const products = items ;
      return  products.map((p,index) => <ProductCardCopy product={p} key={index} deleteItem={deleteProduct}  />)
    }, [items])
  
  
  
  return (
    <>
      <h1>{ categ}</h1>
      {/* <input type="text" placeholder='Search...' value={search} onChange={handleSearch}/> */}
      <div className={gridStyles.grid_template}>
      {cards}
      </div>
      <ShowMoreButton isVisible={isMore} onClick={getNext} />
  </>
  )
}
