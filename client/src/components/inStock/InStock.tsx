
type Props = {
  inStock: boolean;
};

export default function InStock({ inStock }: Props) {
  return (
    <h2>
      {inStock ? "in Stock" : "Out of stock"}
    </h2>
  );
}
