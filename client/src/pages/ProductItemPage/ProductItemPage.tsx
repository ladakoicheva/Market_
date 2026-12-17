import { useEffect, useState } from 'react';
import { getProductOne } from '../../api/products';
import { useParams } from 'react-router';
import type { productI } from '../../redux/product/types';
import InStock from '../../components/InStock';
import {  useAppSelector } from '../../redux/hooks';
import { formatPrice } from '../../helpers/formatPrice';
import ComplaintModal from './ComplaintModal';
import Image from '@/components/Image';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { DrawerDemo } from '@/pages/ProductItemPage/EditDraw';
import { Flag, } from "lucide-react";
import { Button } from '@/components/ui/button';






export default function ProductItemPage() {
  const { id } = useParams();
  const [item, setItem] = useState<productI | null>(null);
  const [isComplaint, setIsComplaint] = useState(false);
  const { user } = useAppSelector((s) => s.user);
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
    <main className="flex h-[50vh] w-full gap-8 p-6 max-md:flex-col self-center overflow-auto">
      <div className="w-full h-full flex-1 overflow-hidden rounded-xl flex justify-center bg-gray-50">
        <Image id={ item.id} type = {item.imageType}  className="h-full object-cover rounded-2xl" />
      </div>
      <div className="flex flex-1 flex-col gap-6">
        <div className="flex items-baseline justify-between">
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
        <h1 className="text-3xl font-semibold">{item.name}</h1>
        <h2 className="text-2xl font-medium">{formatPrice(item.price)}</h2>
        <Separator />
        <div className="flex items-baseline justify-between">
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



  
