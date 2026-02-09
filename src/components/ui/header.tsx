"use client"

import { AdminNav } from "@/components/navigation/admin-nav"
import { EducatorNav } from "@/components/navigation/educator-nav"
import { StudentNav } from "@/components/navigation/student-nav"
import { useAppSelector } from "@/store/hooks"
import { RootState } from "@/store/store"
import { User } from "@/types/users"

type HeaderProps = Readonly<{
  users: User | null;
}>;
export default function Header({users}: HeaderProps) {
  const {user} = useAppSelector((state: RootState) => state.auth);
  switch (user?.role?.toLowerCase()) {
    case "admin":
      return  <AdminNav users={users} />
    case "educator":
      return <EducatorNav users={users} />
    case "student":
      return <StudentNav users={users} />
    default:
      return null
  }
}