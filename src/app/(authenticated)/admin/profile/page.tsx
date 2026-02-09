
import AdminProfile from "@/components/admin-details/admin-profile"
import { cookies } from "next/headers";

const AdminProfilePage = async() => {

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
    
  return <AdminProfile userId={userId}/>
}

export default AdminProfilePage
