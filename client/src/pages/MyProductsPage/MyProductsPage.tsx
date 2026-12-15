
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import Loader from '../../components/Loader/Loader';
import { useMemo } from 'react';
import ProductCardCopy from '@/components/ProductCardCopy/ProductCardCopy';
import { AuthHock } from '../../HOC/AuthHock';
import { deleteProductOneData } from '../../redux/product/productSlice';
import style from '../AllProductPage/AllProductPage.module.css';
import { useEffect } from 'react';
import { getUserProductsData } from '../../redux/product/productSlice';


function MyProductsPage() {

  const { products } = useAppSelector((s) => s.productData);
  const dispatch = useAppDispatch();
  const { isLoadingApp } = useAppSelector((s) => s.user);
  const { user } = useAppSelector((state) => state.user);
  const deleteProduct = (id: number,imageType:string|null) => {
    dispatch(deleteProductOneData({ id, imageType }))
  }


useEffect(() => {

    if (!user) return
    dispatch(getUserProductsData(user.id));

}, [dispatch, user?.id, user?.role]);
  
  

  const cards = useMemo(() => {
    return products.map((p) => <ProductCardCopy product={p} key={p.id} deleteItem={() => deleteProduct(p.id,p.imageType)} />)
  }, [products])
  if (isLoadingApp) return <Loader />

  if (products.length <= 0) return <h1>No products</h1>

  return (
    <>
      <div className={style.grid_template}>
      {cards}
    </div>
    </>

  )
}



export default AuthHock(MyProductsPage)
