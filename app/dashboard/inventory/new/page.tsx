import { prisma } from "@/lib/prisma";
import { createItem } from "../actions";

import InventoryForm from "@/components/forms/InventoryForm";
import PageHeader from "@/components/common/PageHeader";

export default async function NewInventoryItemPage() {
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
        title="Add Inventory Item"
        description="Create a new inventory item."
      />

      <InventoryForm
        action={createItem}
        categories={categories}
        units={units}
      />
    </>
  );
}