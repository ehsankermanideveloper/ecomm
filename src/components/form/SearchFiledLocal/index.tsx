import { cn } from "@/lib/utils";
import { SearchNormal1 } from "iconsax-react";
import { useEffect, useState, type FC } from "react";
import { Input } from "../../ui/input";

interface SearchFiledProps {
    onChange?: (value: string) => void;
    className?: string;
    placeholder: string;
    isPending?: boolean;
}

const SearchFiledLocal: FC<SearchFiledProps> = ({
    onChange,
    className,
    placeholder,
  }) => {
  
    const [text, setText] = useState<string>("");

    useEffect(() => {
        const handler = setTimeout(() => {
            if (onChange) onChange(text);
        }, 500);

        return () => {
            clearTimeout(handler);
        };
    }, [text]);

    return (
        <div
            className={cn(
                "flex flex-row justify-start gap-1 w-full max-w-72 items-center bg-grayscale-50 rounded-xl relative",
                className
            )}
        >
            <SearchNormal1 size="1.3rem" className="absolute start-2" />
            <Input
                className="border-none focus:outline-none bg-transparent flex-1 leading-none focus-visible:ring-0 px-9"
                placeholder={placeholder}
                onChange={(e) => setText(e?.target?.value)}
                value={text}
            />
            
        </div>
    );
};
export default SearchFiledLocal;