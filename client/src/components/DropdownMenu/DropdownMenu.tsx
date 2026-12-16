
import { Button } from "@/components/ui/button";
import {
  DropdownMenu as DropdownMenuPrimitive,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type props = {
  items: Iterable<React.ReactNode>| React.ReactNode;
  label: string,
  children:React.ReactNode
}

export default function DropdownMenu({items,label,children}:props) {



  return (
  

    <DropdownMenuPrimitive>
      <DropdownMenuTrigger render={<Button variant='ghost'>{children }</Button>} />
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>{label }</DropdownMenuLabel>
          {items}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        {/* <DropdownMenuItem>GitHub</DropdownMenuItem>
        <DropdownMenuItem>Support</DropdownMenuItem>
        <DropdownMenuItem disabled>API</DropdownMenuItem> */}
      </DropdownMenuContent>
    </DropdownMenuPrimitive>
  )
}

  