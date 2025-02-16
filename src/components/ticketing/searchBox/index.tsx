import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { useState, type FC } from "react";

interface SearchBoxProps {
  onClickSearch?: (value: string) => void;
  className?: string;
}

const SearchBox: FC<SearchBoxProps> = ({ className, onClickSearch }) => {
  const [value, setValue] = useState("");
  const t=useTranslations()

  const handleClick = () => {
    if (value.length > 2 && onClickSearch) onClickSearch(value);
  };

  return (
    <div className={cn("flex flex-row ", className)}>
      <input
        className="border border-gray-300  w-full p-1  rounded-s-xl focus:outline-none"
        placeholder={t('address-search-placeholder')}
        onChange={(e) => setValue(e.target.value)}
      />
      <button
        className="border border-gray-300 text-grayscale-700 border-s-0 rounded-e-lg px-2"
        onClick={handleClick}
      >
        search
      </button>
    </div>
  );
};
export default SearchBox;
