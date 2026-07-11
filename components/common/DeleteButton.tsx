"use client";

import { Trash2 } from "lucide-react";

interface DeleteButtonProps {
  onClick?: () => void;
}

export default function DeleteButton({
  onClick,
}: DeleteButtonProps) {
  return (
    <button
      type="submit"
      onClick={onClick}
      className="inline-flex items-center rounded-md bg-red-600 px-3 py-2 text-white hover:bg-red-700"
    >
      <Trash2 className="mr-2 h-4 w-4" />
      Delete
    </button>
  );
}