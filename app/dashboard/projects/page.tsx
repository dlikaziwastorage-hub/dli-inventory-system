import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({
    orderBy: {
      code: "asc",
    },
  });

  return (
    <div className="space-y-6">

      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            Projects
          </h1>

          <p className="text-muted-foreground">
            Manage construction projects.
          </p>
        </div>

        <Link
          href="/dashboard/projects/new"
          className="rounded-lg bg-black px-5 py-2 text-white"
        >
          + Add Project
        </Link>

      </div>

      <div className="rounded-xl border">

        <table className="w-full">

          <thead className="border-b bg-gray-50">

            <tr>
              <th className="p-3 text-left">
                Code
              </th>

              <th className="p-3 text-left">
                Name
              </th>
            </tr>

          </thead>

          <tbody>

            {projects.map((project) => (
              <tr
                key={project.id}
                className="border-b"
              >
                <td className="p-3">
                  {project.code}
                </td>

                <td className="p-3">
                  {project.name}
                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}