import Link from "next/link";

import { prisma } from "@/lib/prisma";

import PageHeader from "@/components/common/PageHeader";
import InventoryTable from "@/components/tables/InventoryTable";

export default async function InventoryPage() {
  const itemsRaw = await prisma.inventoryItem.findMany({
  where: {
    isActive: true,
  },
    include: {
      category: true,
      unit: true,
    },
    orderBy: {
      name: "asc",
    },
  });

  const items = itemsRaw.map((item) => ({
    id: item.id,
    itemCode: item.itemCode,
    name: item.name,
    soraniName: item.soraniName,
    currentStock: item.currentStock,

    // Use sellingPrice since InventoryTable displays unitPrice
    unitPrice: Number(item.sellingPrice),

    category: item.category,
    unit: item.unit,
  }));

  return (
    <>
      <PageHeader
        title="Inventory"
        description="Manage all inventory items."
        action={
          <Link
            href="/dashboard/inventory/new"
            className="rounded-lg bg-black px-4 py-2 text-white"
          >
            + Add Item
          </Link>
        }
      />

      <InventoryTable items={items} />
    </>
  );
}