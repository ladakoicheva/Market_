import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

type props = {
  isOwner: boolean,
  deleteItem: any
}


export default function DeleteProduct({isOwner,deleteItem}:props) {
  return isOwner && (
    <Button
      type="button"
      className="absolute right-2 top-2 z-10 flex size-9 items-center justify-center rounded-md bg-black/60 text-white transition-colors hover:bg-red-600"
      onClick={deleteItem}
    >
      <Trash2 className="size-4" />
    </Button>
  )
}
