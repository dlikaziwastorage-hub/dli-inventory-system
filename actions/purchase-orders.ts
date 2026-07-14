"use server";

import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export async function createPurchaseOrder(formData: FormData) {
  const supplierId = formData.get("supplierId")?.toString();
  const createdById = formData.get("createdById")?.toString();
  const invoiceNumber = formData.get("invoiceNumber")?.toString();
  const invoiceDate = formData.get("invoiceDate")?.toString();

  if (!supplierId) {
    throw new Error("Supplier is required.");
  }

  if (!createdById) {
    throw new Error("User is required.");
  }

  const count = await prisma.purchaseOrder.count();

  const poNumber = `PO-${String(count + 1).padStart(5, "0")}`;

  const purchaseOrder = await prisma.purchaseOrder.create({
  data: {
    poNumber,
    supplierId,
    createdById,

    invoiceNumber: invoiceNumber || undefined,

    invoiceDate: invoiceDate
      ? new Date(invoiceDate)
      : undefined,

    subtotal: 0,
    discount: 0,
    tax: 0,
    total: 0,
  },
});

redirect(`/dashboard/purchasing/${purchaseOrder.id}`);
}