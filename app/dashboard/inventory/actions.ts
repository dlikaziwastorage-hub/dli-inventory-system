"use server";

import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export async function createItem(formData: FormData) {
  const itemCode = formData.get("itemCode") as string;
  const name = formData.get("name") as string;
  const soraniName = formData.get("soraniName") as string;

  const categoryId = formData.get("categoryId") as string;
  const unitId = formData.get("unitId") as string;
  const supplierId = formData.get("supplierId") as string;

  const unitPrice = Number(formData.get("unitPrice"));

  await prisma.inventoryItem.create({
    data: {
      itemCode,
      name,
      soraniName,
      categoryId: categoryId || null,
      unitId: unitId || null,
      supplierId: supplierId || null,
      itemClass: "INVENTORY",
      openingStock: 0,
      currentStock: 0,
      unitPrice,
    },
  });

  redirect("/dashboard/inventory");
}

export async function updateItem(formData: FormData) {
  const id = formData.get("id") as string;

  const itemCode = formData.get("itemCode") as string;
  const name = formData.get("name") as string;
  const soraniName = formData.get("soraniName") as string;

  const categoryId = formData.get("categoryId") as string;
  const unitId = formData.get("unitId") as string;
  const supplierId = formData.get("supplierId") as string;

  const unitPrice = Number(formData.get("unitPrice"));

  await prisma.inventoryItem.update({
    where: {
      id,
    },
    data: {
      itemCode,
      name,
      soraniName,
      categoryId: categoryId || null,
      unitId: unitId || null,
      supplierId: supplierId || null,
      unitPrice,
    },
  });

  redirect("/dashboard/inventory");
}

export async function deleteItem(id: string) {
  await prisma.inventoryItem.delete({
    where: {
      id,
    },
  });

  redirect("/dashboard/inventory");
}