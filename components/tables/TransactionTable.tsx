"use client";

import EmptyState from "@/components/common/EmptyState";

interface Transaction {
  id: string;
  transactionNo: string;
  type: string;
  quantity: number;
  notes: string | null;
  createdAt: Date;

  item: {
    itemCode: string;
    name: string;
  };

  user: {
    fullName: string;
  } | null;

  fromLocation: {
    name: string;
  } | null;

  toLocation: {
    name: string;
  } | null;
}

interface Props {
  transactions: Transaction[];
}

export default function TransactionTable({
  transactions,
}: Props) {
  if (transactions.length === 0) {
    return (
      <EmptyState
        title="No transactions"
        description="Inventory movements will appear here."
      />
    );
  }

  const badge = (type: string) => {
    switch (type) {
      case "PURCHASE":
        return "bg-green-100 text-green-700";

      case "ISSUE":
        return "bg-red-100 text-red-700";

      case "TRANSFER":
        return "bg-blue-100 text-blue-700";

      case "RETURN":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-purple-100 text-purple-700";
    }
  };

  return (
    <div className="rounded-xl border bg-white overflow-hidden">

      <table className="w-full">

        <thead className="bg-gray-50 border-b">

          <tr>

            <th className="p-3 text-left">Date</th>

            <th className="p-3 text-left">
              Transaction #
            </th>

            <th className="p-3 text-left">
              Type
            </th>

            <th className="p-3 text-left">
              Item
            </th>

            <th className="p-3 text-left">
              Qty
            </th>

            <th className="p-3 text-left">
              User
            </th>

            <th className="p-3 text-left">
              Notes
            </th>

          </tr>

        </thead>

        <tbody>

          {transactions.map((tx) => (

            <tr
              key={tx.id}
              className="border-b hover:bg-gray-50"
            >

              <td className="p-3">
                {new Date(
                  tx.createdAt
                ).toLocaleDateString()}
              </td>

              <td className="p-3 font-medium">
                {tx.transactionNo}
              </td>

              <td className="p-3">

                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${badge(
                    tx.type
                  )}`}
                >
                  {tx.type}
                </span>

              </td>

              <td className="p-3">

                <div className="font-medium">
                  {tx.item.itemCode}
                </div>

                <div className="text-sm text-gray-500">
                  {tx.item.name}
                </div>

              </td>

              <td className="p-3 font-semibold">
                {tx.quantity}
              </td>

              <td className="p-3">
                {tx.user?.fullName ?? "-"}
              </td>

              <td className="p-3">
                {tx.notes ?? "-"}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}