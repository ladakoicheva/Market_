import type { productI } from "../../features/product/types";
import style from './ProductCard.module.css';
import { addToHistory } from "../../api/history";
import {  useAppSelector } from "../../redux/hooks";
import { Link, useNavigate } from "react-router";
import Button from "../Button/Button";
import { formatPrice } from "../../helpers/formatPrice";
import DeleteIcon from "../../icons/DeleteIcon";
import Image from "../Image/Image";
import InStock from "../InStock/InStock";


type props = {
  product: productI,
  deleteItem:(id: number) => Promise<void>|void
}

export default function ProductCard({ product,deleteItem }: props) {
  const { user } = useAppSelector((s) => s.user);
  const navigate = useNavigate();
  console.log(product)
  // const handleEdit = () => {
  //   if (!openModal) return;
  //   openModal();
  //   dispatch(updateEditProduct(product));
  // };

  const buyItem =  async() => {
    const res = await addToHistory({ owner: user?.email ?? '', products: [product] });
    if(res.ok)navigate('/history')
  }
  


  return (
    <div className={style.card}>
      <Link to={`/productItem/${product.id}`}>
      <div className={style.image}>
        <Image id={product.id} type={product.imageType}/>
          
        {user?.id === product.userID &&
          <>
        <div className={style.delete}>
              <DeleteIcon className={style.deleteIcon} deleteItem={() => {
                
                deleteItem(product.id)
              } 
          } />
          </div>
        </>
        }
        <InStock inStock={product.inStock} />
      </div>

      <div className={style.productInfo}>
        <h2 className={style.productName}>{product.name}</h2>
        <p className={style.productPrice}>
          { formatPrice(+product.price)}
          </p>
          
        </div>
        </Link>
      <Button text="Buy" onClick={buyItem} isAsync={true} />
     
   </div>
  )
}



  