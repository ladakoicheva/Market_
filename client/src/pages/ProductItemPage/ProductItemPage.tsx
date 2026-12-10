import { useEffect, useRef, useState } from 'react';
import { getProductOne } from '../../api/products';
import { useParams } from 'react-router';
import type { productI } from '../../redux/product/types';
import InStock from '../../components/InStock/InStock';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { formatPrice } from '../../helpers/formatPrice';
import ComplaintModal from '../../components/ComplaintModal/ComplaintModal';
import style from './ProductItemPage.module.css';
import Image from '@/components/Image/Image';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { DrawerDemo } from '@/components/EditDraw/EditDraw';
import { Flag, } from "lucide-react";
import { Button } from '@/components/ui/button';






export default function ProductItemPage() {
  const { id } = useParams();
  const [item, setItem] = useState<productI | null>(null);
  const [isComplaint, setIsComplaint] = useState(false);
  const { user } = useAppSelector((s) => s.user);
  const dispatch = useAppDispatch();
  const isOwner = user?.id == item?.userID;
 

 
  useEffect(() => {
    const getProduct = async () => {
      if (!id) return;
      const res = await getProductOne(Number(id));
      if (res.ok) setItem(res.data);

    }
    getProduct()
  }, [id])

  
  const updateItem = (data:productI)=>setItem(data)







if(!item) return <div>...loading</div>

  return (
    <main className={style.wrap}>
      <div className={style.productInfo}>
        <Image id={ item.id} type = {item.imageType} />
      </div>
      <div className={style.productInfoItem}>
        <div className={style.productOptions}>
          <InStock inStock={item.inStock} />
          <div className='flex items-center gap-5 '>
            {!isOwner && user && <Button
              onClick={() => setIsComplaint(true)}
              className='p-2'
              variant='destructive' >
              Send Complaint <Flag />
            </Button>}
             {isComplaint && <ComplaintModal product={item} close={()=>setIsComplaint(false)}/>}
            {isOwner && <DrawerDemo product={item} updateItem={updateItem} />}

          </div>
         
        </div>
        <h1>{item.name}</h1>
        <h2>{formatPrice(item.price) }</h2>
        <Separator />
        <div className={style.category}>
          <span>Category</span>
          <Badge className='p-4'>{item.category}</Badge>
        </div>
      </div>
    </main>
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



  // <div>
     
  //       <article>

  //         <div>
  //           <InStock inStock={item.inStock} />
  //         </div>

  //         <div>

  //           <div>
  //             <div>
  //               <div>{!edit ? <EditIcon edit={editProductInfo} /> : <SaveIcon onClick={saveEditProduct} />}</div>
  //               {!isOwner && <div>
  //                 <ComplaintIcon onClick={()=>setIsComplaint(true)} />
  //                 {isComplaint && <ComplaintModal product={item} close={()=>setIsComplaint(false)}/>}
  //               </div>}
  //             </div>
          
  //             {!edit ?
  //               <h1>{item.name}</h1> :

  //               <input ref={nameInputRef} type="text"
                
  //                 defaultValue={item.name} />}

  //             {!edit ?
  //               <h2>{formatPrice(item.price)}  </h2>
  //               : <input ref={priceInputRef} defaultValue={item.price} type="number" min='0'
  //              />}

  //             {!edit ?
  //               <h4>category: {item.category} </h4> :
  //               <CategorySelect selectRef={categorySelectRef}
  //                 value={item.category}

  //               />}
           
  //           </div>

  //         </div>



  //       </article>
  //   </div>