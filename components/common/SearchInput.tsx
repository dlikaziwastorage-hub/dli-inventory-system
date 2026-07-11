"use client";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchInput({
  value,
  onChange,
}: SearchInputProps) {
  return (
    <input
      type="text"
      placeholder="Search inventory..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full max-w-sm rounded-lg border px-4 py-2"
    />
  );
}