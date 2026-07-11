import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function DataToolbar({
  children,
}: Props) {
  return (
    <div className="mb-4 flex items-center justify-between">
      {children}
    </div>
  );
}