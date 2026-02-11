import EducatorProfile from '@/components/educator-details/educator-profile'
import { cookies } from 'next/headers';

const page = async() => {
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
  
  return <EducatorProfile userId={userId}/>
}

export default page

