export default function TransactionItem({ transaction }) {
  return (
    <li>
      {transaction.title} - ₹ {transaction.amount}
    </li>
  );
}
