import {
  DropdownMenuItem,
  } from "@/components/ui/dropdown-menu"
import style from './AllProductPage.module.css'
import {  useMemo } from "react";
import { useProducts } from "../../hooks/useProducts/useProducts";
import DropdownMenu from "@/components/DropdownMenu/DropdownMenu";
import ShowMoreButton from "../../components/ShowMoreButton/ShowMoreButton";
import { getAllProducts } from "../../api/products";
import { getAllProductsForSearch } from "../../api/search";
import type { productI } from "../../redux/product/types";
import ProductCardCopy from "@/components/ProductCardCopy/ProductCardCopy";
import { useAppSelector } from '@/redux/hooks';
import { ListFilter } from "lucide-react";
import { Link } from "react-router";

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


  // useEffect(() => {
  //   getProductsBySearchDB(searchValue)
  
  // },[searchValue,getProductsBySearchDB])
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

      {/* <input type="text" placeholder='Search...' value={search} onChange={handleSearch} /> */}
      
      <div className={style.grid_template}>
      {cards}
      </div>
      <ShowMoreButton isVisible={isMore} onClick={getNext} />
    </>
  
  )
}
