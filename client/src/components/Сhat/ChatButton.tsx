import { MessageCircle } from "lucide-react";
import type { MouseEventHandler } from "react";
import { Button } from "@/components/ui/button";

type Props = {
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

export default function ChatButton({ onClick }: Props) {
  return (
    <Button
      type="button"
      size="icon"
      aria-label="Open chat"
      onClick={onClick}
      className="fixed bottom-6 right-6 z-10 size-20 rounded-full shadow-lg"
    >
      <MessageCircle className="size-7" />
    </Button>
  );
}
