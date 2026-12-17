
import {
  Select as BaseSelect,
  SelectContent,
  SelectGroup,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type Props = {
  onChange: any
  value: string;
  options: Iterable<React.ReactNode> | React.ReactNode;
  label: string;
  className?: string;
  style?:any
};

export default function Select({ onChange, value, label, options, className, style }: Props) {


  return (
    <BaseSelect id="category"
    
      name="category"
      value={value || null}
      onValueChange={(nextValue) => onChange(nextValue ?? "")}>
      <SelectTrigger className={className?className:'w-full' } style={style}>
        <SelectValue placeholder="Select a category" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup >
          <SelectLabel >{label}</SelectLabel>
          {options}
        </SelectGroup>
      </SelectContent>
    </BaseSelect>
  )
}


