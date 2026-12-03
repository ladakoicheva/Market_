import  { useMemo } from 'react'
import { useAppSelector } from '../../redux/hooks';
import { Link } from 'react-router';
import { Button } from "@/components/ui/button";
import { ListFilter } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function Category() {
  const categories = useAppSelector((s) => s.productData.categories);

  const categItems = useMemo(() => {
    return categories.map((c) => (
      <DropdownMenuItem key={c.text}>
      <Link to={`/products/${c.text}`}>{c.text.toLowerCase()}</Link>
    </DropdownMenuItem>))
  },[categories])

  
  return (
  

    <DropdownMenu>
      <DropdownMenuTrigger render={<Button  variant='ghost'><ListFilter /></Button>} />
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Categories</DropdownMenuLabel>
          {categItems}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        {/* <DropdownMenuItem>GitHub</DropdownMenuItem>
        <DropdownMenuItem>Support</DropdownMenuItem>
        <DropdownMenuItem disabled>API</DropdownMenuItem> */}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

  