import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { receivePurchaseOrder } from "@/actions/receive-purchase-order";

interface Props {
  searchParams: Promise<{
    id?: string;
  }>;
}

export default async function ReceivePurchaseOrderPage({
  searchParams,
}: Props) {
  const { id } = await searchParams;

  if (!id) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">
          Receive Purchase Order
        </h1>

        <p className="text-red-600">
          Purchase Order not specified.
        </p>

        <Link
          href="/dashboard/purchasing"
          className="rounded-lg border px-5 py-2"
        >
          Back
        </Link>
      </div>
    );
  }

  const purchaseOrder = await prisma.purchaseOrder.findUnique({
    where: {
      id,
    },
  });

  if (!purchaseOrder) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">
          Purchase Order Not Found
        </h1>

        <Link
          href="/dashboard/purchasing"
          className="rounded-lg border px-5 py-2"
        >
          Back
        </Link>
      </div>
    );
  }

  if (purchaseOrder.status === "RECEIVED") {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">
          Purchase Order Already Received
        </h1>

        <p className="text-green-600">
          This purchase order has already been received.
        </p>

        <Link
          href={`/dashboard/purchasing/${purchaseOrder.id}`}
          className="rounded-lg bg-blue-600 px-6 py-3 text-white"
        >
          Back to Purchase Order
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">
        Receive Purchase Order
      </h1>

      <p className="text-gray-500">
        This will add all purchase quantities to inventory.
      </p>

      <form
        action={receivePurchaseOrder}
        className="mt-8"
      >
        <input
          type="hidden"
          name="purchaseOrderId"
          value={id}
        />

        <button
          type="submit"
          className="rounded-lg bg-green-600 px-6 py-3 text-white"
        >
          Receive Purchase Order
        </button>
      </form>
    </div>
  );
}