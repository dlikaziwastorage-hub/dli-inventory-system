"use server";

import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export async function receivePurchaseOrder(formData: FormData) {
  const purchaseOrderId = formData.get("purchaseOrderId")?.toString();

  console.log("Receiving:", purchaseOrderId);

  if (!purchaseOrderId) {
    throw new Error("Purchase Order ID is required.");
  }

  const purchaseOrder = await prisma.purchaseOrder.findUnique({
    where: {
      id: purchaseOrderId,
    },
    include: {
      items: true,
    },
  });

  console.log("Purchase Order:", purchaseOrder);

  if (!purchaseOrder) {
    throw new Error("Purchase Order not found.");
  }

  if (purchaseOrder.status === "RECEIVED") {
  redirect(`/dashboard/purchasing/${purchaseOrder.id}`);
}

  for (const item of purchaseOrder.items) {
    console.log("Receiving Item:", item);

    await prisma.inventoryItem.update({
      where: {
        id: item.inventoryItemId,
      },
      data: {
        currentStock: {
          increment: item.quantity,
        },
      },
    });

    console.log("Inventory updated");

    await prisma.transaction.create({
      data: {
        transactionNo: `PUR-${Date.now()}-${item.id}`,
        type: "PURCHASE",
        quantity: item.quantity,
        itemId: item.inventoryItemId,
        userId: purchaseOrder.createdById,
        notes: `Received from ${purchaseOrder.poNumber}`,
      },
    });

    console.log("Transaction created");
  }

  await prisma.purchaseOrder.update({
    where: {
      id: purchaseOrder.id,
    },
    data: {
      status: "RECEIVED",
    },
  });

  console.log("Purchase Order updated");

  redirect(`/dashboard/purchasing/${purchaseOrder.id}`);
}