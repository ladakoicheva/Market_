import type { ReactNode } from 'react';

type ProductsGridProps = {
  children: ReactNode;
};

export default function ProductsGrid({ children }: ProductsGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 p-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:gap-6">
      {children}
    </div>
  );
}
