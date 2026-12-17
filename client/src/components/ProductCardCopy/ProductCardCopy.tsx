import { Button } from "@/components/ui/button";
import type { DeleteProductHandler, productI } from "../../redux/product/types";
import { Link } from "react-router";
import { formatPrice } from "../../helpers/formatPrice";
import Image from "../Image";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAppSelector } from "@/redux/hooks";
import InStock from "../InStock";

type Props = {
  product: productI
  deleteItem: DeleteProductHandler
}
import DeleteProduct from "./DeleteProduct";

export default function ProductCardCopy({ product, deleteItem }: Props) {
  
  const {user} = useAppSelector((s)=>s.user)
  const isOwner = user?.id === product.userID


  return (
    <Card className="relative mx-auto h-full w-full max-w-sm bg-neutral-900 pt-0 text-stone-50">
      <Link to={`/productItem/${product.id}`} className="block">
        <div className="relative aspect-video w-full overflow-hidden rounded-t-xl">
          <Image
            id={product.id}
            type={product.imageType}
            className="h-full w-full object-cover"
          />
        </div>
        <CardHeader>
          <CardAction>
            <InStock inStock={product.inStock} />
          </CardAction>
          <CardTitle>{product.name}</CardTitle>
          <CardDescription className="text-stone-300">
            {formatPrice(+product.price)}
          </CardDescription>
        </CardHeader>
      </Link>
      <DeleteProduct isOwner={isOwner }  deleteItem={() => deleteItem(product.id,product.imageType)}/>
      <CardFooter className="mt-auto bg-neutral-800">
        <Button className="w-full">Buy</Button>
      </CardFooter>
    </Card>
  )
}

