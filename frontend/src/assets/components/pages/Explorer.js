import { useState, useContext } from "react";
import { TransactionContext } from "../context/TransactionContext";
import SearchBar from "../components/explorer/SearchBar";
import TransactionList from "../components/explorer/TransactionList";

export default function Explorer() {
  const { transactions } = useContext(TransactionContext);
  const [search, setSearch] = useState("");

  const filtered = transactions.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Explorer</h1>
      <SearchBar setSearch={setSearch} />
      <TransactionList transactions={filtered} />
    </div>
  );
}
