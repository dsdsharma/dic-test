import { Suspense, useEffect, useState } from "react";
import { useList } from "../queries/listQueries";

export default function ListComponent() {
  const { data, isLoading, isError } = useList();
  // we will later impliment debouncing for better UX
  const [input, setInput] = useState("");
  const [sortBy, setSortBy] = useState("up");
  const [list, setList] = useState(data);

  if (isError) {
    return <div>Something Went Wrong.</div>;
  }

  useEffect(() => {
    setList(data);
  }, [data]);

  const toggleSort = () => {
    const newValue = sortBy === "up" ? "down" : "up";
    setSortBy(newValue);
    const newlist = list.sort((a, b) =>
      newValue === "up"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name),
    );
    setList(newlist);
  };

  return (
    <Suspense fallback={<div style={{ color: "black" }}>Loading....</div>}>
      {isLoading ? (
        <div>Loading....</div>
      ) : (
        <div>
          <label htmlFor="">Search By Name</label>
          <input
            type="text"
            onChange={(e) => setInput(e.target.value)}
            value={input}
          />
          <button onClick={() => toggleSort()}>Sort By {sortBy}</button>

          {list
            .filter((user: any) => user.name.includes(input))
            .map((user: any) => (
              <div style={{ display: "flex", gap: "12px", border: "2px" }}>
                <div> {user.name} </div>
                <div>{user.address.city}</div>
                <div>{user.email}</div>
              </div>
            ))}
        </div>
      )}
    </Suspense>
  );
}
