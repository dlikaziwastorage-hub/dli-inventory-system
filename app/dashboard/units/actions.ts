"use server";

import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export async function createUnit(formData: FormData) {
  const name = formData.get("name") as string;

  await prisma.unit.create({
    data: {
      name,
    },
  });

  redirect("/dashboard/units");
}