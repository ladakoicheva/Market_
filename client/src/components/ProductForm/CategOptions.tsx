import { useAppSelector } from '@/redux/hooks';
import {
  SelectItem,
} from "@/components/ui/select"

export default function CategOptions() {
  const { categories } = useAppSelector((s) => s.productData);


  return categories.map(
    (c) => <SelectItem key={c.text} value={c.text}>
      {c.text}
    </SelectItem>)
}
