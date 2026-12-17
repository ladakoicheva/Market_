import { Badge } from "./ui/badge";

type Props = {
  inStock: boolean;
};

export default function InStock({ inStock }: Props) {
  return (
    <Badge
      variant="outline"
      className={inStock
        ? "border-transparent bg-green-600 text-white"
        : "border-transparent bg-red-600 text-white"}
        >
      {inStock ? "In Stock" : "Out Of Stock"}
    </Badge>
  );
}
