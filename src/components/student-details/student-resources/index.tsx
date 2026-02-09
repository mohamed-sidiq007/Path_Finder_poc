"use client";

import { PageHeader } from "@/components/ui/welcome-card";
import { ResourceSearchBar } from "./resource-searchbar";
import { ResourceCategory } from "./resource-category";
import { ResourceGrid } from "./resource-grid";
import { useState, useMemo } from "react";
import { RESOURCE_CATEGORIES } from "@/utils/constant";
import type { ResourceItem } from "@/types/resources";
import type { Resource } from "./resource-grid";

interface StudentResourcesProps {
  resources: ResourceItem[];
}

export default function StudentResources({
  resources,
}: Readonly<StudentResourcesProps>) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const mappedResources: Resource[] = useMemo(() => {
    
    return resources?.map((item) => ({
      id: item?.id,
      description: item?.description,
      title: item?.title,
      category: item?.resource_type,
      type: item?.attachment?.file_type ?? "file",

      uploadedBy: item?.attachment?.uploadedByUser
        ? `${item?.attachment?.uploadedByUser?.first_name} ${item?.attachment?.uploadedByUser?.last_name}`
        : "Unknown",
      downloads: 0,
    }));
  }, [resources]);

  const filteredResources = mappedResources?.filter((res) => {
    const matchCategory =
      activeCategory === null || res.category === activeCategory;

    const matchSearch = res?.title
      .toLowerCase()
      .includes(searchQuery?.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 space-y-6">
        <PageHeader
          title="Resource Library"
          description="Educational materials and guides to help your college journey"
        />

        <ResourceSearchBar onSearch={setSearchQuery} />

        <ResourceCategory
          categories={RESOURCE_CATEGORIES}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        <ResourceGrid
          resources={filteredResources}
          onDownload={(res) => console.log("Download", res)}
        />
      </div>
    </div>
  );
}
