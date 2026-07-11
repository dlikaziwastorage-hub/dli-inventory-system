import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function SuppliersPage() {
  const suppliers = await prisma.supplier.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Suppliers
          </h1>

          <p className="text-muted-foreground">
            Manage suppliers
          </p>
        </div>

        <Link
          href="/dashboard/suppliers/new"
          className="rounded-lg bg-black px-5 py-2 text-white"
        >
          + Add Supplier
        </Link>
      </div>

      <div className="rounded-xl border">
        <table className="w-full">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="p-3 text-left">
                Supplier Name
              </th>
            </tr>
          </thead>

          <tbody>
            {suppliers.map((supplier) => (
              <tr key={supplier.id} className="border-b">
                <td className="p-3">
                  {supplier.name}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}