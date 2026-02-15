import { useContext } from "react";
import { TransactionContext } from "../../context/TransactionContext";

export default function CategoryBreakdown() {
  const { transactions } = useContext(TransactionContext);

  const categories = {};

  transactions.forEach((t) => {
    categories[t.category] =
      (categories[t.category] || 0) + t.amount;
  });

  return (
    <div>
      <h3>Category Breakdown</h3>
      {Object.keys(categories).map((cat) => (
        <p key={cat}>
          {cat}: ₹ {categories[cat]}
        </p>
      ))}
    </div>
  );
}
