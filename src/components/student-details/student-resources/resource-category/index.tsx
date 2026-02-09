"use client";

import { Button } from "@/components/ui/button";

type Category = {
  label: string;
  value: string | null;
};

type Props = Readonly<{
  categories: Category[];
  activeCategory: string | null;
  onSelectCategory: (value: string | null) => void;
}>;

export function ResourceCategory({
  categories,
  activeCategory,
  onSelectCategory,
}: Props) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {categories?.map((category) => (
        <Button
          key={category?.label}
          variant={
            category?.value === activeCategory ? "default" : "outline"
          }
          size="sm"
          onClick={() => onSelectCategory(category?.value)}
        >
          {category?.label}
        </Button>
      ))}
    </div>
  );
}
