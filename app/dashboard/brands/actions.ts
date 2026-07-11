"use server";

import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export async function createBrand(formData: FormData) {
  const name = formData.get("name") as string;

  await prisma.brand.create({
    data: {
      name,
    },
  });

  redirect("/dashboard/brands");
}