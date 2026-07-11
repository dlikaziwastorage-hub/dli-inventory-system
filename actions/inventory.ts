"use server";

import { prisma } from "@/lib/prisma";

export async function getInventoryItems() {
  return await prisma.inventoryItem.findMany({
    orderBy: {
      name: "asc",
    },
    include: {
      category: true,
      brand: true,
      supplier: true,
      unit: true,
    },
  });
}