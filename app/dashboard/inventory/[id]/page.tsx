import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

import { updateItem } from "../actions";

import InventoryForm from "@/components/forms/InventoryForm";
import PageHeader from "@/components/common/PageHeader";

export default async function EditInventoryItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const item = await prisma.inventoryItem.findUnique({
    where: {
      id,
    },
  });

  if (!item) {
    notFound();
  }

  const categories = await prisma.category.findMany({
    orderBy: {
      name: "asc",
    },
  });

  const units = await prisma.unit.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return (
    <>
      <PageHeader
        title="Edit Inventory Item"
        description="Update an existing inventory item."
      />

      <InventoryForm
        action={updateItem}
        item={item}
        categories={categories}
        units={units}
      />
    </>
  );
}