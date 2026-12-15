"use client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRouter } from "next/navigation";

const items = [
  { label: "10", value: "10" },
  { label: "20", value: "20" },
  { label: "30", value: "30" },
  { label: "50", value: "50" },
  { label: "100", value: "100" },
];

export default function Header({
  title = "Judul",
  desc = "Deskripsi",
  showSearch = false,
  createTo,
  createMode = "navigate",
  addPopup,
  search,
  setSearch,
  limit,
  setLimit,
}) {
  const router = useRouter();
  return (
    <div className="flex flex-col gap-8 mr-2">
      <div className="text-3xl text-stone-700 dark:text-white">
        <h1 className="font-bold mb-1">{title}</h1>
        <p className="text-base">{desc}</p>
      </div>
      <div
        className={`flex w-full ${showSearch ? "justify-between" : "justify-end"}`}
      >
        {showSearch && (
          <div className="flex gap-3">
            <Input
              className="w-full"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Select value={String(limit)} onValueChange={setLimit}>
              <SelectTrigger className="w-fit max-w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {items.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        )}
        {createMode === "dialog" ? (
          <Button className="bg-green-600 px-7 rounded-2xl" onClick={addPopup}>
            Create data
          </Button>
        ) : (
          <div onClick={() => router.push(createTo)}>
            <Button className="bg-green-600 px-7 rounded-2xl">
              Create data
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
