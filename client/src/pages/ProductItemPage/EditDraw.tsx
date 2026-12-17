import { toast } from "sonner";
import { Pencil } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import {  useState } from "react";
import { Button } from "@/components/ui/button";
import { editProductOneData } from "@/redux/product/productSlice";
import type { productI } from "@/redux/product/types";
import ProductForm from "../../components/ProductForm/ProductForm";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

import { useAppDispatch } from "@/redux/hooks";
import type { productFormValues } from "../../components/ProductForm/types";

type props = {
  product: productI;
  updateItem: (data: productI) => void;
}


export function DrawerDemo({ product, updateItem }: props) {
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobile();
  const dispatch = useAppDispatch();



  const saveEditProduct = async (newProduct:productFormValues) => {
  

    const action = await dispatch(editProductOneData({ ...product,...newProduct }))

    if (action.payload?.ok) {
      cancelEditProduct();
      updateItem({ ...product, ...action.payload.data })
      toast.success("Edited")

    } else {
      console.error('Failed to edit product:', action.payload?.e);
    }
  }


  const cancelEditProduct = () => {
  
    setOpen(false);
  }

  return (
    <Drawer
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
      }}
      showSwipeHandle={isMobile}
      swipeDirection={isMobile ? "down" : "right"}
    >
      <DrawerTrigger render={<Button variant="secondary">Edit your product<Pencil /></Button>} />
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Edit your Product</DrawerTitle>
          <DrawerDescription>
            Change the product fields and click "Save"
          </DrawerDescription>
        </DrawerHeader>
        <ProductForm isEdit={true} initialValues={{
          image: null,
          name: product.name,
          category: product.category,
          price: product.price,
          inStock: product.inStock
        }}
  
        saveEditProduct={saveEditProduct}
        />
       
        <DrawerFooter>

          {/* <Button onClick={saveEditProduct} className="h-8.5">
            Save
          </Button> */}
          <DrawerClose render={<Button variant="outline" onClick={cancelEditProduct}>Cancel</Button>} />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
