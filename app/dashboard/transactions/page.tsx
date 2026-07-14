import { prisma } from "@/lib/prisma";
import PageHeader from "@/components/common/PageHeader";
import TransactionTable from "@/components/tables/TransactionTable";

export default async function TransactionsPage() {
  const transactions = await prisma.transaction.findMany({
    include: {
      item: true,
      user: true,
      fromLocation: true,
      toLocation: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <>
      <PageHeader
        title="Transactions"
        description="Inventory movement history."
      />

      <TransactionTable transactions={transactions} />
    </>
  );
}