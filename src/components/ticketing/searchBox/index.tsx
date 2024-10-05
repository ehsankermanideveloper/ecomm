import { cn } from "@/lib/utils";
import { useState, type FC } from "react";

interface SearchBoxProps {
  onClickSearch?: (value: string) => void;
  className?: string;
}

const SearchBox: FC<SearchBoxProps> = ({ className, onClickSearch }) => {
  const [value, setValue] = useState("");

  const handleClick = () => {
    if (value.length > 2 && onClickSearch) onClickSearch(value);
  };

  return (
    <div className={cn("flex flex-row ", className)}>
      <input
        className="border border-black w-full p-1  rounded-s-sm focus:outline-none"
        placeholder="Search"
        onChange={(e) => setValue(e.target.value)}
      />
      <button
        className="border border-black border-s-0 rounded-e-sm px-2"
        onClick={handleClick}
      >
        search
      </button>
    </div>
  );
};
export default SearchBox;
