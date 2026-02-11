
import { cookies } from "next/headers";
import StudentProfile from "@/components/student-details/student-profile";

const page = async () => {

  const cookieStore = await cookies();
  const userCookie = cookieStore.get("user");

  let userId = "";

  if (userCookie?.value) {
    try {
      const user = JSON.parse(userCookie.value);
      userId = user.id;
    } catch (error) {
      console.log("Invalid user cookie",error);
    }
  }

  return <StudentProfile userId={userId} />;
};

export default page;
