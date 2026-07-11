import { ReactNode } from "react";

interface FormCardProps {
  children: ReactNode;
}

export default function FormCard({
  children,
}: FormCardProps) {
  return (
    <div className="rounded-xl border bg-background p-6 shadow-sm">
      {children}
    </div>
  );
}