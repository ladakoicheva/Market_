import { useState } from "react";
import style from './AllProductPage.module.css'
import {  useMemo } from "react";
import { useProducts } from "../../hooks/useProducts/useProducts";
import Category from "@/components/Category/Categories";
import ShowMoreButton from "../../components/ShowMoreButton/ShowMoreButton";
import { getAllProducts } from "../../api/products";
import { getAllProductsForSearch } from "../../api/search";
import type { productI } from "../../features/product/types";
import FilterIcon from "../../icons/FilterIcon";
import FilterModal from "../../components/FilterModal/FilterModal";
import ProductCardCopy from "@/components/ProductCardCopy/ProductCardCopy";



export default function AllProductPage() {

  
  const [isModalOpen, setIsModalOpen] = useState(false);
  // const [search, setSearch] = useState('');
 

 const { 
    products : { items } ,
    getNext,
    isMore,
    deleteProduct
   
  } = useProducts<productI>({
    getProductsAll: getAllProducts,
    getProductsSearch: getAllProductsForSearch,
    // search,
    
   

    
  });
  // useEffect(() => {
  //   getProductsBySearchDB(searchValue)
  
  // },[searchValue,getProductsBySearchDB])
  
 
  
  const cards = useMemo(() => {
       const products = items ;
      return products.map((p,index) => <ProductCardCopy product={p} key={index} deleteItem={deleteProduct}  />)
    }, [items])


  
  return (
    <>
      <div >
        <Category/>
      </div>

      {/* <input type="text" placeholder='Search...' value={search} onChange={handleSearch} /> */}
      
      <div className={style.grid_template}>
      {cards}
      </div>
      <ShowMoreButton isVisible={isMore} onClick={getNext} />
    </>
  
  )
}
