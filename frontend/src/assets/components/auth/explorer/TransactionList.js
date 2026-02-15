import TransactionItem from "./TransactionItem";

export default function TransactionList({ transactions }) {
  return (
    <ul>
      {transactions.map((t) => (
        <TransactionItem key={t._id} transaction={t} />
      ))}
    </ul>
  );
}
