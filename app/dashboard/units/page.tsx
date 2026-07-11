import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function UnitsPage() {
  const units = await prisma.unit.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Units
          </h1>

          <p className="text-muted-foreground">
            Manage inventory units
          </p>
        </div>

        <Link
          href="/dashboard/units/new"
          className="rounded-lg bg-black px-5 py-2 text-white"
        >
          + Add Unit
        </Link>
      </div>

      <div className="rounded-xl border">
        <table className="w-full">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="p-3 text-left">
                Unit Name
              </th>
            </tr>
          </thead>

          <tbody>
            {units.map((unit) => (
              <tr key={unit.id} className="border-b">
                <td className="p-3">
                  {unit.name}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}