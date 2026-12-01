import { useEffect, useRef, useState } from 'react';
import { getProductOne } from '../../api/products';
import { useParams } from 'react-router';
import style from './ProductItemPage.module.css'
import type { productI } from '../../features/product/types';
import InStock from '../../components/InStock/InStock';
import EditIcon from '../../icons/EditIcon';
import CategorySelect from '../../components/CategorySelect/CategorySelect';
import { editProductOneData } from '../../features/product/productSlice';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import SaveIcon from '../../icons/SaveIcon';
import { formatPrice } from '../../helpers/formatPrice';
import ComplaintIcon from '../../icons/ComplaintIcon';
import ComplaintModal from '../../components/ComplaintModal/ComplaintModal';



export default function ProductItemPage() {
  const { id } = useParams();
  const [item, setItem] = useState<productI | null>(null);
  const [edit, setEdit] = useState(false);
  const [isComplaint, setIsComplaint] = useState(false);
  const { user } = useAppSelector((s) => s.user);
  const dispatch = useAppDispatch()
  const nameInputRef = useRef<HTMLInputElement>(null);
  const priceInputRef = useRef<HTMLInputElement>(null);
  const categorySelectRef = useRef<HTMLSelectElement>(null);
 
  useEffect(() => {
    const getProduct = async () => {
      if (!id) return;
      const res = await getProductOne(Number(id));
      if (res.ok) setItem(res.data);

    }
    getProduct()
  }, [id])

  const editProductInfo = () => {
    setEdit(true);
  }

  // const editField = (ref: RefObject<HTMLInputElement | HTMLSelectElement | null>, value: string) => {
  //   if (!ref.current) return;
  //   ref.current.value = value;
  // };

  const saveEditProduct = async () => {
    if (!item || !nameInputRef.current || !priceInputRef.current || !categorySelectRef.current) return
    const action = await dispatch(editProductOneData({
      ...item,
      name: nameInputRef.current.value,
      price: +priceInputRef.current.value,
      category: categorySelectRef.current.value
    }))
    
    if (action.payload?.ok) {
      setEdit(false)
      setItem({ ...item, ...action.payload.data })
    } else {
      console.error('Failed to edit product:', action.payload?.e );
    }
  }



  return (
    <div className={style.wrapper} >
      {item &&
        <article className={style.product}>

          <div className={style.image}>
            <InStock inStock={item.inStock} />
          </div>

          <div className={style.infoWrapp}>

            <div className={style.info}>
              <div className={style.actions}>
                <div>{!edit ? <EditIcon edit={editProductInfo} /> : <SaveIcon onClick={saveEditProduct} />}</div>
                {user?.id !== item.userID && <div>
                  <ComplaintIcon onClick={()=>setIsComplaint(true)} />
                  {isComplaint && <ComplaintModal product={item} close={()=>setIsComplaint(false)}/>}
                </div>}
              </div>
          
              {!edit ?
                <h1>{item.name}</h1> :

                <input ref={nameInputRef} type="text"
                
                  defaultValue={item.name} />}

              {!edit ?
                <h2>{formatPrice(item.price)}  </h2>
                : <input ref={priceInputRef} defaultValue={item.price} type="number" min='0'
               />}

              {!edit ?
                <h4>category: {item.category} </h4> :
                <CategorySelect selectRef={categorySelectRef}
                  value={item.category}

                />}
           
            </div>

          </div>



        </article>}
    </div>
  )

}


// 
//   id: string;
//   name: string;
//   category: "electronics" | "clouthing" | "food" 
//   price: number;
//   inStock: boolean;
//   owner?: string;
//   oldCategory?: string;
// 