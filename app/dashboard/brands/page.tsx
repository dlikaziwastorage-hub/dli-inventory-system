import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function BrandsPage() {
  const brands = await prisma.brand.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Brands</h1>

          <p className="text-muted-foreground">
            Manage inventory brands
          </p>
        </div>

        <Link
          href="/dashboard/brands/new"
          className="rounded-lg bg-black px-5 py-2 text-white"
        >
          + Add Brand
        </Link>
      </div>

      <div className="rounded-xl border">
        <table className="w-full">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="p-3 text-left">Brand Name</th>
            </tr>
          </thead>

          <tbody>
            {brands.map((brand) => (
              <tr key={brand.id} className="border-b">
                <td className="p-3">{brand.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}