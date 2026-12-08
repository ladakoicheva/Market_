import { useAppSelector } from '../../redux/hooks';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type Props = {
  onChange: (value: string) => void;
  value: string;
};

export default function CategorySelect({ onChange, value }: Props) {
  const { categories } = useAppSelector((s) => s.productData);

  return (
     <Select id="category"
      name="category"
      value={value || null}
      onValueChange={(nextValue) => onChange(nextValue ?? "")}>
      <SelectTrigger className="w-full ">
        <SelectValue  placeholder="Select a category"/>
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Categories</SelectLabel>
       {categories.map(
         (c) =>  <SelectItem key={c.text} value={c.text}>
          
           {c.text}
        </SelectItem>)
        }
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

//  <Select placeholder="Select category" className="w-full max-w-48"  id="category"
//       name="category"
//       {...data}>
//       <SelectTrigger>
//         <SelectValue />
//       </SelectTrigger>
//       <SelectContent>
//         <SelectGroup>
//           <SelectLabel>Categories</SelectLabel>
//        {categories.map(
//          (c) => <option
//            value={c.text}
//            key={c.text}>
//            {c.text}
//          </option>)
//         }
//         </SelectGroup>
//       </SelectContent>
//     </Select>