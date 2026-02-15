import { useContext } from "react";
import { TransactionContext } from "../../context/TransactionContext";

export default function SummaryCard() {
  const { transactions } = useContext(TransactionContext);

  const total = transactions.reduce(
    (acc, curr) => acc + curr.amount,
    0
  );

  return (
    <div>
      <h3>Total Balance</h3>
      <p>₹ {total}</p>
    </div>
  );
}
