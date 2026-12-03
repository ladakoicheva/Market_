import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { productI } from "../../features/product/types"
import { Link } from "react-router"
import { Trash2 } from "lucide-react"
import { formatPrice } from "../../helpers/formatPrice"
import Image from "../Image/Image"
import styles from "./ProductCardCopy.module.css"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAppSelector } from "@/redux/hooks"

type Props = {
  product: productI
  deleteItem: (id: number) => Promise<void> | void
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
            <Badge
              variant="outline"
              className={product.inStock ? styles.inStockBadge : styles.outOfStockBadge}
            >
              {product.inStock ? "In Stock" : "Out Of Stock"}
            </Badge>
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
          onClick={() => deleteItem(product.id)}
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

