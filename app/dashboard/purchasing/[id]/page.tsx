import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { deletePurchaseItem } from "@/actions/purchase-items";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function PurchaseOrderDetailsPage({
  params,
}: Props) {
  const { id } = await params;

  const purchaseOrder = await prisma.purchaseOrder.findUnique({
    where: {
      id,
    },
    include: {
      supplier: true,
      createdBy: true,
      items: {
        include: {
          inventoryItem: true,
        },
      },
    },
  });

  if (!purchaseOrder) {
    notFound();
  }

  return (
    <div className="space-y-8">

      <div className="flex items-center justify-between">
  <div>
    <h1 className="text-3xl font-bold">
      Purchase Order
    </h1>

    <p className="text-gray-500">
      {purchaseOrder.poNumber}
    </p>
  </div>

  <div className="flex gap-3">

    <div className="flex gap-3">
  {purchaseOrder.status !== "RECEIVED" && (
    <>
      <Link
        href={`/dashboard/purchasing/${purchaseOrder.id}/add-item`}
        className="rounded-lg bg-blue-600 px-5 py-2 text-white"
      >
        Add Item
      </Link>

      <Link
        href={`/dashboard/purchasing/receive?id=${purchaseOrder.id}`}
        className="rounded-lg bg-green-600 px-5 py-2 text-white"
      >
        Receive
      </Link>
    </>
  )}

  <Link
    href="/dashboard/purchasing"
    className="rounded-lg border px-5 py-2"
  >
    Back
  </Link>
</div>

    <Link
      href="/dashboard/purchasing"
      className="rounded-lg border px-5 py-2"
    >
      Back
    </Link>

  </div>
</div>

      {/* Purchase Information */}

      <div className="rounded-xl border bg-white p-6">

        <h2 className="mb-4 text-xl font-semibold">
          Purchase Information
        </h2>

        <div className="grid grid-cols-2 gap-6">

          <div>
            <p className="text-gray-500">Supplier</p>

            <p className="font-semibold">
              {purchaseOrder.supplier.name}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Created By</p>

            <p className="font-semibold">
              {purchaseOrder.createdBy.fullName}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Status</p>

            <span className="rounded bg-blue-100 px-3 py-1 text-sm">
              {purchaseOrder.status}
            </span>
          </div>

          <div>
            <p className="text-gray-500">Invoice Number</p>

            <p>
              {purchaseOrder.invoiceNumber || "-"}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Invoice Date</p>

            <p>
              {purchaseOrder.invoiceDate
                ? new Date(
                    purchaseOrder.invoiceDate
                  ).toLocaleDateString()
                : "-"}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Created</p>

            <p>
              {new Date(
                purchaseOrder.createdAt
              ).toLocaleDateString()}
            </p>
          </div>

        </div>

      </div>

      {/* Items */}

      <div className="rounded-xl border bg-white p-6">

        <h2 className="mb-4 text-xl font-semibold">
          Purchase Items
        </h2>

        <table className="w-full">

          <thead className="border-b bg-gray-50">

            <tr>

              <th className="p-3 text-left">
                Item
              </th>

              <th className="p-3 text-left">
                Quantity
              </th>

              <th className="p-3 text-left">
                Cost
              </th>

              <th className="p-3 text-left">
                Total
              </th>
              <th className="p-3 text-left">
  Actions
</th>

            </tr>

          </thead>

          <tbody>

            {purchaseOrder.items.length === 0 ? (

              <tr>

                <td
                  colSpan={5}
                  className="p-6 text-center text-gray-500"
                >
                  No items yet.
                </td>

              </tr>

            ) : (

              purchaseOrder.items.map((item) => (

                <tr
                  key={item.id}
                  className="border-b"
                >

                  <td className="p-3">
                    {item.inventoryItem.itemCode}
                    <br />

                    <span className="text-sm text-gray-500">
                      {item.inventoryItem.name}
                    </span>
                  </td>

                  <td className="p-3">
                    {item.quantity}
                  </td>

                  <td className="p-3">
                    ${Number(item.costPrice).toFixed(2)}
                  </td>

                  <td className="p-3">
                    ${Number(item.total).toFixed(2)}
                  </td>
                  <td className="p-3">
  <form action={deletePurchaseItem.bind(null, item.id)}>
    <button
      type="submit"
      className="rounded bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700"
      onClick={(e) => {
        if (!confirm("Delete this purchase item?")) {
          e.preventDefault();
        }
      }}
    >
      Delete
    </button>
  </form>
</td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

      {/* Totals */}

      <div className="rounded-xl border bg-white p-6">

        <h2 className="mb-4 text-xl font-semibold">
          Totals
        </h2>

        <div className="space-y-2">

          <div className="flex justify-between">
            <span>Subtotal</span>

            <span>
              ${Number(purchaseOrder.subtotal).toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Discount</span>

            <span>
              ${Number(purchaseOrder.discount).toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Tax</span>

            <span>
              ${Number(purchaseOrder.tax).toFixed(2)}
            </span>
          </div>

          <hr />

          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>

            <span>
              ${Number(purchaseOrder.total).toFixed(2)}
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}
