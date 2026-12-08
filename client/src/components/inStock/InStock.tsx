import { Badge } from "../ui/badge";
import styles from "./InStock.module.css"

type Props = {
  inStock: boolean;
};

export default function InStock({ inStock }: Props) {
  return (
    <Badge
      variant="outline"
      className={inStock ? styles.inStockBadge : styles.outOfStockBadge}
        >
      {inStock ? "In Stock" : "Out Of Stock"}
    </Badge>
  );
}
