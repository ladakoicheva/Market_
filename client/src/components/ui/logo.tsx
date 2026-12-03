import { ShoppingBag } from "lucide-react";
import { Link } from "react-router";

export default function Logo() {
  return (
   <Link to ="/" className="flex items-center gap-2.5 font-bold text-xl tracking-tight">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
        <ShoppingBag className="h-5 w-5" />
      </div>
      <span className ="transition-transform delay-300 hover:scale-110">
        Market
      </span>
    </Link>
  )
}
