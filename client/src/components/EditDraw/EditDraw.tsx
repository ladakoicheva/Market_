import * as React from "react";
import { toast } from "sonner";
import { Pencil } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { editProductOneData } from "@/redux/product/productSlice";
import type { productI } from "@/redux/product/types";
import { Input } from "../ui/input";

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
import Select from "../Select/Select";
import CategOptions from "../CategOptions";
import {
  Field,
  FieldLabel
} from "@/components/ui/field"
import { useAppDispatch } from "@/redux/hooks";


type props = {
  product: productI;
  updateItem: (data: productI) => void;
}


export function DrawerDemo({ product, updateItem }: props) {
  const [open, setOpen] = React.useState(false);
  const [category, setCategory] = React.useState(product.category);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const priceInputRef = useRef<HTMLInputElement>(null);
  const isMobile = useIsMobile();
  const dispatch = useAppDispatch();


  const saveEditProduct = async () => {

    const action = await dispatch(editProductOneData({
      ...product,
      name: nameInputRef.current?.value ?? "",
      price: Number(priceInputRef.current?.value),
      category
    }))

    if (action.payload?.ok) {
      cancelEditProduct();
      updateItem({ ...product, ...action.payload.data })
      toast.success("Edited")

    } else {
      console.error('Failed to edit product:', action.payload?.e);
    }
  }


  const cancelEditProduct = () => {
    nameInputRef.current = null;
    priceInputRef.current = null;
    setOpen(false);
  }

  return (
    <Drawer
      open={open}
      onOpenChange={(nextOpen) => {
        if (nextOpen) setCategory(product.category);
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
        <div className="w-full p-4 flex flex-col gap-2" >
          <Field>
            <FieldLabel htmlFor="productName">
              <h1>Product Name</h1>
            </FieldLabel>
            <Input
              className="bg-transparent p-2"
              placeholder="product name"
              ref={nameInputRef}
              type="text"
              name="productName"
              defaultValue={product.name} />
          </Field>

          <Field>
            <FieldLabel htmlFor="productPrice">
              <h1>Product Price</h1>
            </FieldLabel>
            <Input
              className="bg-transparent p-2"
              placeholder="product price"
              ref={priceInputRef}
              type="number"
              min='0'
              name="productName" defaultValue={product.price} />
          </Field>

          <Field>
            <FieldLabel htmlFor="category">
              <h1>Product Category</h1>
            </FieldLabel>
            <Select
              options={<CategOptions />}
              label="Categories"
              onChange={setCategory}
              value={category} />
          </Field>
        </div>

        <DrawerFooter>

          <Button onClick={saveEditProduct} className="h-[34px]">
            Save
          </Button>
          <DrawerClose render={<Button variant="outline" onClick={cancelEditProduct}>Cancel</Button>} />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
