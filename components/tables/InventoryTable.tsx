"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

import DeleteButton from "@/components/common/DeleteButton";
import EmptyState from "@/components/common/EmptyState";
import SearchInput from "@/components/common/SearchInput";
import StockBadge from "@/components/badges/StockBadge";
import SectionCard from "@/components/cards/SectionCard";
import DataToolbar from "./DataToolbar";

import { deleteItem } from "@/app/dashboard/inventory/actions";

interface InventoryItem {
  id: string;
  itemCode: string;
  name: string;
  soraniName: string | null;
  currentStock: number;
  unitPrice: number;

  category?: {
    name: string;
  } | null;

  unit?: {
    name: string;
  } | null;
}

interface InventoryTableProps {
  items: InventoryItem[];
}

export default function InventoryTable({
  items,
}: InventoryTableProps) {
  const [search, setSearch] = useState("");

  const filteredItems = useMemo(() => {
    const q = search.toLowerCase();

    return items.filter(
      (item) =>
        item.itemCode.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        (item.soraniName ?? "").toLowerCase().includes(q)
    );
  }, [items, search]);

  return (
    <>
      <DataToolbar>
        <SearchInput
          value={search}
          onChange={setSearch}
        />
      </DataToolbar>

      <SectionCard>
        {filteredItems.length === 0 ? (
          <EmptyState
            title="No inventory found"
            description="Try another search."
          />
        ) : (
          <table className="w-full">
            <thead className="border-b bg-gray-50">
              <tr>
                <th className="p-3 text-left">Code</th>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Category</th>
                <th className="p-3 text-left">Unit</th>
                <th className="p-3 text-left">Stock</th>
                <th className="p-3 text-left">Price</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredItems.map((item) => (
                <tr
                  key={item.id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-3 font-medium">
                    {item.itemCode}
                  </td>

                  <td className="p-3">
                    <div className="font-medium">
                      {item.name}
                    </div>

                    {item.soraniName && (
                      <div className="text-sm text-gray-500">
                        {item.soraniName}
                      </div>
                    )}
                  </td>

                  <td className="p-3">
                    {item.category?.name ?? "-"}
                  </td>

                  <td className="p-3">
                    {item.unit?.name ?? "-"}
                  </td>

                  <td className="p-3">
                    <StockBadge stock={item.currentStock} />
                  </td>

                  <td className="p-3">
                    ${item.unitPrice.toFixed(2)}
                  </td>

                  <td className="p-3">
                    <div className="flex gap-2">
                      <Link
                        href={`/dashboard/inventory/${item.id}`}
                        className="rounded bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700"
                      >
                        Edit
                      </Link>

                      <form action={deleteItem.bind(null, item.id)}>
  <DeleteButton />
</form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </SectionCard>
    </>
  );
}
