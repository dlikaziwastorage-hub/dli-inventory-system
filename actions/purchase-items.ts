"use server";

import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export async function addPurchaseItem(formData: FormData) {
  const purchaseOrderId = formData.get("purchaseOrderId")?.toString();
  const inventoryItemId = formData.get("inventoryItemId")?.toString();

  const quantity = Number(formData.get("quantity"));
  const costPrice = Number(formData.get("costPrice"));

  if (!purchaseOrderId || !inventoryItemId) {
    throw new Error("Missing purchase order or item.");
  }

  const total = quantity * costPrice;

  await prisma.purchaseOrderItem.create({
    data: {
      purchaseOrderId,
      inventoryItemId,
      quantity,
      costPrice,
      discount: 0,
      tax: 0,
      total,
    },
  });

  const items = await prisma.purchaseOrderItem.findMany({
    where: {
      purchaseOrderId,
    },
  });

  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.total),
    0
  );

  await prisma.purchaseOrder.update({
    where: {
      id: purchaseOrderId,
    },
    data: {
      subtotal,
      total: subtotal,
    },
  });

  redirect(`/dashboard/purchasing/${purchaseOrderId}`);
}
export async function deletePurchaseItem(id: string) {
  const purchaseItem = await prisma.purchaseOrderItem.findUnique({
    where: {
      id,
    },
  });

  if (!purchaseItem) {
    throw new Error("Purchase item not found.");
  }

  const purchaseOrderId = purchaseItem.purchaseOrderId;

  await prisma.purchaseOrderItem.delete({
    where: {
      id,
    },
  });

  const items = await prisma.purchaseOrderItem.findMany({
    where: {
      purchaseOrderId,
    },
  });

  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.total),
    0
  );

  await prisma.purchaseOrder.update({
    where: {
      id: purchaseOrderId,
    },
    data: {
      subtotal,
      total: subtotal,
    },
  });

  redirect(`/dashboard/purchasing/${purchaseOrderId}`);
}