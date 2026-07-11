"use server";

import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export async function createProject(formData: FormData) {
  const code = formData.get("code") as string;
  const name = formData.get("name") as string;

  await prisma.project.create({
    data: {
      code,
      name,
    },
  });

  redirect("/dashboard/projects");
}