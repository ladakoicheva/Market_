import {
  DropdownMenuItem,
  } from "@/components/ui/dropdown-menu"
import {  useMemo } from "react";
import { useProducts } from "../hooks/useProducts/useProducts";
import DropdownMenu from "@/components/DropdownMenu";
import { Button } from "@/components/ui/button";
import { getAllProducts } from "../api/products";
import { getAllProductsForSearch } from "../api/search";
import type { productI } from "../redux/product/types";
import ProductCardCopy from "@/components/ProductCardCopy/ProductCardCopy";
import { useAppSelector } from '@/redux/hooks';
import { ListFilter } from "lucide-react";
import { Link } from "react-router";
import ProductsGrid from "@/components/ProductsGrid";

export default function AllProductPage() {

  
  // const [search, setSearch] = useState('');
 
const categories = useAppSelector((s) => s.productData.categories);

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


  const categItems = useMemo(() => {
    return categories.map((c) => (
      <DropdownMenuItem key={c.text}>
        <Link to={`/products/${c.text}`}>{c.text.toLowerCase()}</Link>
      </DropdownMenuItem>))
  }, [categories]);

 
  
  const cards = useMemo(() => {
       const products = items ;
      return products.map((p,index) => <ProductCardCopy product={p} key={index} deleteItem={deleteProduct}  />)
    }, [items])


  
  return (
    <>
      <div >
        <DropdownMenu label={'Categories'} items={categItems}><ListFilter/></DropdownMenu>
      </div>

      
      <ProductsGrid>{cards}</ProductsGrid>
      {isMore && <Button onClick={getNext}>Show more...</Button>}
    </>
  
  )
}
