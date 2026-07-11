"use server";

import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export async function createSupplier(formData: FormData) {
  const name = formData.get("name") as string;

  await prisma.supplier.create({
    data: {
      name,
    },
  });

  redirect("/dashboard/suppliers");
}