import Link from "next/link";

import { prisma } from "@/lib/prisma";

import PageHeader from "@/components/common/PageHeader";
import InventoryTable from "@/components/tables/InventoryTable";

export default async function InventoryPage() {
  const itemsRaw = await prisma.inventoryItem.findMany({
    include: {
      category: true,
      unit: true,
    },
    orderBy: {
      name: "asc",
    },
  });

  const items = itemsRaw.map((item) => ({
    ...item,
    unitPrice: Number(item.unitPrice),
  }));

  return (
    <>
      <PageHeader
        title="Inventory"
        description="Manage all inventory items."
        action={
          <Link
            href="/dashboard/inventory/new"
            className="rounded-lg bg-black px-5 py-2 text-white"
          >
            + Add Item
          </Link>
        }
      />

      <InventoryTable items={items} />
    </>
  );
}