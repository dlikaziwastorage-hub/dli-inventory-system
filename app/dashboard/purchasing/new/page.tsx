import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { createPurchaseOrder } from "@/actions/purchase-orders";

export default async function NewPurchaseOrderPage() {
  const suppliers = await prisma.supplier.findMany({
    orderBy: {
      name: "asc",
    },
  });

  const users = await prisma.user.findMany({
    orderBy: {
      fullName: "asc",
    },
  });

  const items = await prisma.inventoryItem.findMany({
    where: {
      isActive: true,
    },
    orderBy: {
      name: "asc",
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          New Purchase Order
        </h1>

        <p className="text-gray-500">
          Create a new purchase order
        </p>
      </div>

      <form
        action={createPurchaseOrder}
        className="space-y-6"
      >
        {/* Purchase Information */}

        <div className="rounded-xl border bg-white p-6">
          <h2 className="mb-4 text-xl font-semibold">
            Purchase Information
          </h2>

          <div className="grid grid-cols-2 gap-6">

            <div>
              <label className="mb-2 block font-medium">
                Supplier
              </label>

              <select
                name="supplierId"
                className="w-full rounded-lg border p-3"
                required
              >
                <option value="">
                  Select Supplier
                </option>

                {suppliers.map((supplier) => (
                  <option
                    key={supplier.id}
                    value={supplier.id}
                  >
                    {supplier.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Created By
              </label>

              <select
                name="createdById"
                className="w-full rounded-lg border p-3"
                required
              >
                <option value="">
                  Select User
                </option>

                {users.map((user) => (
                  <option
                    key={user.id}
                    value={user.id}
                  >
                    {user.fullName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Invoice Number
              </label>

              <input
                name="invoiceNumber"
                className="w-full rounded-lg border p-3"
                placeholder="INV-001"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Invoice Date
              </label>

              <input
                type="date"
                name="invoiceDate"
                className="w-full rounded-lg border p-3"
              />
            </div>

          </div>
        </div>

        {/* First Item */}

        <div className="rounded-xl border bg-white p-6">
          <h2 className="mb-4 text-xl font-semibold">
            First Purchase Item
          </h2>

          <div className="grid grid-cols-3 gap-6">

            <div>
              <label className="mb-2 block font-medium">
                Inventory Item
              </label>

              <select
                name="inventoryItemId"
                className="w-full rounded-lg border p-3"
                required
              >
                <option value="">
                  Select Item
                </option>

                {items.map((item) => (
                  <option
                    key={item.id}
                    value={item.id}
                  >
                    {item.itemCode} - {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Quantity
              </label>

              <input
                type="number"
                name="quantity"
                min="1"
                defaultValue={1}
                className="w-full rounded-lg border p-3"
                required
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Cost Price
              </label>

              <input
                type="number"
                step="0.01"
                name="costPrice"
                className="w-full rounded-lg border p-3"
                required
              />
            </div>

          </div>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            className="rounded-lg bg-black px-6 py-3 text-white"
          >
            Save Purchase Order
          </button>

          <Link
            href="/dashboard/purchasing"
            className="rounded-lg border px-6 py-3"
          >
            Cancel
          </Link>
        </div>

      </form>
    </div>
  );
}