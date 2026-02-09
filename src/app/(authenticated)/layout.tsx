import Header from "@/components/ui/header";
import { User } from "@/types/users";
import { STORAGE_KEYS } from "@/utils/constant";
import { getUserAction } from "@/utils/graphql/users/action";
import { cookies } from "next/headers";

export default async function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const cookieStore = await cookies();
  const userCookie =  cookieStore.get(STORAGE_KEYS.USER)?.value;

  let users: User | null = null;

if (userCookie) {
  const parsedUser = JSON.parse(userCookie);
  if (parsedUser?.id) {
    users = await getUserAction(parsedUser.id);
  }
}
  return (
    <>
      <Header users={users} />
      {/* <main className="min-h-screen bg-background"> */}
      {children}
      {/* </main> */}
    </>
  );
}
