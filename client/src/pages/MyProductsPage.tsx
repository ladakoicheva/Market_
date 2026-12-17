
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import Loader from '../components/Loader';
import { useMemo } from 'react';
import ProductCardCopy from '@/components/ProductCardCopy/ProductCardCopy';
import { AuthHock } from '../HOC/AuthHock';
import { deleteProductOneData } from '../redux/product/productSlice';
import { useEffect } from 'react';
import { getUserProductsData } from '../redux/product/productSlice';
import ProductsGrid from '@/components/ProductsGrid';


function MyProductsPage() {

  const { products } = useAppSelector((s) => s.productData);
  const dispatch = useAppDispatch();
  const { isLoadingApp } = useAppSelector((s) => s.user);
  const { user } = useAppSelector((state) => state.user);
  const deleteProduct = (id: number,imageType:string|null) => {
    dispatch(deleteProductOneData({ id, imageType }))
  }
  const symbol = user?.email.indexOf('@');
  const username = user?.email.slice(0,symbol)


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
      <div className='container'><h1>{username+"'s products"  }</h1></div>
      <ProductsGrid>{cards}</ProductsGrid>
    </>

  )
}



export default AuthHock(MyProductsPage)
