
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import Loader from '../../components/Loader/Loader';
import { useMemo } from 'react';
import ProductCardCopy from '@/components/ProductCardCopy/ProductCardCopy';
import { AuthHock } from '../../hocks/AuthHock';
import { deleteProductOneData } from '../../features/product/productSlice';
import style from '../AllProductPage/AllProductPage.module.css'


 function MyProductsPage() {
  
   const { products } = useAppSelector((s) => s.productData);
   const dispatch = useAppDispatch();
   const { isLoadingApp } = useAppSelector((s) => s.user);
   const deleteProduct = (id:number) => {
     dispatch(deleteProductOneData(id))
   }

  const cards = useMemo(() => {
    return products.map((p) => <ProductCardCopy product={p} key={p.id} deleteItem={()=>deleteProduct(p.id)} />)
  },[products])
  if (isLoadingApp) return <Loader />
  
if(products.length <= 0) return  <h1>No products</h1>
 
  return (
    <>  <div className={style.grid_template}>
      {cards  }
    </div>
    </>
  
  )
 }



export default AuthHock(MyProductsPage)
