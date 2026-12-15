import { Button } from "@/components/ui/button";
import type { DeleteProductHandler, productI } from "../../redux/product/types";
import { Link } from "react-router";
import { Trash2 } from "lucide-react";
import { formatPrice } from "../../helpers/formatPrice";
import Image from "../Image/Image";
import styles from "./ProductCardCopy.module.css";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAppSelector } from "@/redux/hooks";
import InStock from "../InStock/InStock";

type Props = {
  product: productI
  deleteItem: DeleteProductHandler
}


export default function ProductCardCopy({ product, deleteItem }: Props) {
  
  const {user} = useAppSelector((s)=>s.user)
  const isOwner = user?.id === product.userID


  return (
    <Card className={styles.card}>
      <Link to={`/productItem/${product.id}`} className={styles.productLink}>
        <div className={styles.imageViewport}>
          <Image
            id={product.id}
            type={product.imageType}
            className={styles.productImage}
          />
        </div>
        <CardHeader>
          <CardAction>
            <InStock inStock={product.inStock} />
          </CardAction>
          <CardTitle>{product.name}</CardTitle>
          <CardDescription className={styles.description}>
            {formatPrice(+product.price)}
          </CardDescription>
        </CardHeader>
      </Link>

      {isOwner && (
        <button
          type="button"
          className={styles.deleteButton}
          onClick={() => deleteItem(product.id,product.imageType)}
        >
          <Trash2  className={styles.deleteIcon} />
        </button>
      )}
      <CardFooter className={styles.footer}>
        <Button className={styles.buyButton}>Buy</Button>
      </CardFooter>
    </Card>
  )
}

