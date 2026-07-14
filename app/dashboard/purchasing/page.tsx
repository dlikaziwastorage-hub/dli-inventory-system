import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function PurchasingPage() {
  const purchaseOrders = await prisma.purchaseOrder.findMany({
    include: {
      supplier: true,
      createdBy: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Purchase Orders</h1>
          <p className="text-muted-foreground">
            Manage purchase orders
          </p>
        </div>

        <Link
          href="/dashboard/purchasing/new"
          className="rounded-lg bg-black px-5 py-2 text-white"
        >
          + New Purchase Order
        </Link>
      </div>

      <div className="rounded-xl border overflow-hidden">
        <table className="w-full">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="p-3 text-left">PO Number</th>
              <th className="p-3 text-left">Supplier</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Total</th>
              <th className="p-3 text-left">Created By</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {purchaseOrders.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-8 text-center text-gray-500">
                  No purchase orders found.
                </td>
              </tr>
            ) : (
              purchaseOrders.map((po) => (
                <tr key={po.id} className="border-b">
                  <td className="p-3 font-medium">{po.poNumber}</td>
                  <td className="p-3">{po.supplier.name}</td>
                  <td className="p-3">
                    <span className="rounded bg-gray-100 px-2 py-1 text-sm">
                      {po.status}
                    </span>
                  </td>
                  <td className="p-3">
                    ${Number(po.total).toFixed(2)}
                  </td>
                  <td className="p-3">{po.createdBy.fullName}</td>
                  <td className="p-3">
                    {new Date(po.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-3">
                    <Link
                      href={`/dashboard/purchasing/${po.id}`}
                      className="text-blue-600 hover:underline"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}