"use client";
import { useState } from "react";

interface FilterProps {
  categories: string[];
  onSelect: (category: string) => void;
}

export default function Filter({ categories, onSelect }: FilterProps) {
  const [selected, setSelected] = useState("All");

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelected(e.target.value);
    onSelect(e.target.value);
  };

  return (
    <div className="mb-6 text-center">
      <select
        value={selected}
        onChange={handleChange}
        className="border px-4 py-2 rounded-lg"
      >
        <option value="All">All</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
    </div>
  );
}
