"use server";

import { prisma } from "@/lib/prisma";
import { ItemClass } from "@prisma/client";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function createItem(formData: FormData) {
  await prisma.inventoryItem.create({
    data: {
      itemCode: formData.get("itemCode")?.toString() || "",
      name: formData.get("name")?.toString() || "",
      soraniName: formData.get("soraniName")?.toString() || null,

      itemClass:
        (formData.get("itemClass") as ItemClass) ??
        ItemClass.INVENTORY,

      openingStock: Number(formData.get("openingStock") || 0),
      currentStock: Number(formData.get("openingStock") || 0),

      minimumStock: Number(formData.get("minimumStock") || 0),
      maximumStock:
        formData.get("maximumStock")
          ? Number(formData.get("maximumStock"))
          : null,

      costPrice: Number(formData.get("costPrice") || 0),
      sellingPrice: Number(formData.get("sellingPrice") || 0),

      shelf: formData.get("shelf")?.toString() || null,
      box: formData.get("box")?.toString() || null,
      barcode: formData.get("barcode")?.toString() || null,
      qrCode: formData.get("qrCode")?.toString() || null,
      notes: formData.get("notes")?.toString() || null,

      categoryId: formData.get("categoryId")?.toString() || null,
      brandId: formData.get("brandId")?.toString() || null,
      supplierId: formData.get("supplierId")?.toString() || null,
      unitId: formData.get("unitId")?.toString() || null,

      isActive: true,
    },
  });

  redirect("/dashboard/inventory");
}

export async function updateItem(id: string, formData: FormData) {
  await prisma.inventoryItem.update({
    where: { id },
    data: {
      itemCode: formData.get("itemCode")?.toString() || "",
      name: formData.get("name")?.toString() || "",
      soraniName: formData.get("soraniName")?.toString() || null,

      itemClass:
        (formData.get("itemClass") as ItemClass) ??
        ItemClass.INVENTORY,

      openingStock: Number(formData.get("openingStock") || 0),

      minimumStock: Number(formData.get("minimumStock") || 0),
      maximumStock:
        formData.get("maximumStock")
          ? Number(formData.get("maximumStock"))
          : null,

      costPrice: Number(formData.get("costPrice") || 0),
      sellingPrice: Number(formData.get("sellingPrice") || 0),

      shelf: formData.get("shelf")?.toString() || null,
      box: formData.get("box")?.toString() || null,
      barcode: formData.get("barcode")?.toString() || null,
      qrCode: formData.get("qrCode")?.toString() || null,
      notes: formData.get("notes")?.toString() || null,

      categoryId: formData.get("categoryId")?.toString() || null,
      brandId: formData.get("brandId")?.toString() || null,
      supplierId: formData.get("supplierId")?.toString() || null,
      unitId: formData.get("unitId")?.toString() || null,
    },
  });

  redirect("/dashboard/inventory");
}

export async function deleteItem(id: string) {
  await prisma.inventoryItem.update({
    where: {
      id,
    },
    data: {
      isActive: false,
    },
  });

  revalidatePath("/dashboard/inventory");
}