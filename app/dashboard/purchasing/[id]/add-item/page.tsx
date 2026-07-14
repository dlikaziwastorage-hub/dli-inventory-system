import { prisma } from "@/lib/prisma";
import { addPurchaseItem } from "@/actions/purchase-items";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function AddPurchaseItemPage({
  params,
}: Props) {
  const { id } = await params;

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

      <h1 className="text-3xl font-bold">
        Add Purchase Item
      </h1>

      <form
        action={addPurchaseItem}
        className="rounded-xl border bg-white p-6 space-y-6"
      >

        <input
          type="hidden"
          name="purchaseOrderId"
          value={id}
        />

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

        <button
          type="submit"
          className="rounded-lg bg-black px-6 py-3 text-white"
        >
          Save Item
        </button>

      </form>

    </div>
  );
}