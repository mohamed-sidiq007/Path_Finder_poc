
"use client";

import { useEffect, useState } from "react";
import { Bell } from "lucide-react";

import { getMyNotifications } from "@/utils/graphql/notification/action";
import { DEFAULT_PAGINATION } from "@/utils/constant";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Card } from "@/components/ui/card";

type Notification = {
  id: string;
  title: string;
  body: string;
};

export default function NotifyPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [page, setPage] = useState<number>(DEFAULT_PAGINATION.PAGE);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const fetchNotifications = async (pageNumber: number) => {
    setLoading(true);

    try {
      const res = await getMyNotifications({
        page: pageNumber,
        limit: DEFAULT_PAGINATION.LIMIT,
      });

      const newNotifications: Notification[] = res?.notifications ?? [];

      // TO REMOVE DUPLICATES BY ID
      setNotifications((prev) => {
        const map = new Map<string, Notification>();

        [...prev, ...newNotifications].forEach((item) => {
          map.set(item.id, item);
        });

        return Array.from(map.values());
      });

      const totalLoaded =
        (pageNumber - 1) * DEFAULT_PAGINATION.LIMIT +
        newNotifications.length;

      if (totalLoaded >= res?.total) {
        setHasMore(false);
      }
    } catch (error) {
      console.error("Failed to fetch notifications", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications(1);
  }, []);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchNotifications(nextPage);
  };

  return (
    <Drawer direction="right">
      <DrawerTrigger asChild>
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5 size-3" />
        </Button>
      </DrawerTrigger>

      <DrawerContent className="w-[350px] sm:w-[400px]">
        <DrawerHeader>
          <DrawerTitle>Notifications</DrawerTitle>
        </DrawerHeader>

        <div className="p-2 space-y-1.5 overflow-y-auto max-h-[90vh]">
          {notifications.length === 0 && !loading && (
            <Card className="text-lg h-full w-full text-muted-foreground flex items-center ">
              No notifications
            </Card>
          )}

          {notifications.map((item) => (
            <div
              key={item.id}
              className="rounded-md border p-2 space-y-1"
            >
              <p className="text-md font-medium">{item.title}</p>
              <p className="text-sm text-muted-foreground">{item.body}</p>
            </div>
          ))}

          {hasMore && (
            <Button
              variant="outline"
              className="mx-20 mt-2 w-40"
              onClick={handleLoadMore}
              disabled={loading}
            >
              {loading ? "Loading..." : "Load more"}
            </Button>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
}