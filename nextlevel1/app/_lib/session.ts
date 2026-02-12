import { cookies } from "next/headers";
import { UserType } from "../_types/user";

//set session wala cookie
export async function setSessionCookie(user: UserType) {
  (await cookies()).set("session", JSON.stringify(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });
}

//get session wala cookie
export async function getSessionCookie(): Promise<UserType | null> {
  const session = (await cookies()).get("session")?.value;
  if (!session) {
    //agar koi session name ka cookie ni hai toh
    return null;
  }
  //but agar mila toh
  const user = JSON.parse(session) as UserType;
  return user;
}

//delete the cookies jiska name session hai jo stored hai browser mai while logging out

export async function deleteSessionCookie(){
  const cookieStore = await cookies();//this will give me all the cookies stored 
  cookieStore.delete("session");//cookie store mai se wo cookie delete krdo jiska name "session" hai

}

