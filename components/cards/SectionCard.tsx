import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function SectionCard({
  children,
}: Props) {
  return (
    <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
      {children}
    </div>
  );
}