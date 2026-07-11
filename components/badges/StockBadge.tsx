interface Props {
  stock: number;
}

export default function StockBadge({
  stock,
}: Props) {
  if (stock <= 0) {
    return (
      <span className="rounded bg-red-100 px-2 py-1 text-xs text-red-700">
        Out of Stock
      </span>
    );
  }

  if (stock <= 10) {
    return (
      <span className="rounded bg-yellow-100 px-2 py-1 text-xs text-yellow-700">
        Low Stock ({stock})
      </span>
    );
  }

  return (
    <span className="rounded bg-green-100 px-2 py-1 text-xs text-green-700">
      In Stock ({stock})
    </span>
  );
}