"use server";

import axios from "axios";
import { redirect } from "next/navigation";
import { UserType } from "../_types/user";
import { deleteSessionCookie, setSessionCookie } from "../_lib/session";
import { deleteAllContactWithUserId } from "./contact";

const API_URL = "http://localhost:3001";

export async function loginAction(formData: FormData) {
  try {
    const response = await axios.get(
      `${API_URL}/users?email=${formData.get("email")}&password=${formData.get(
        "password"
      )}`
    );
    const user: UserType = response.data[0]; //sirf ek user ka data milna hai isliye data[0]
    if (!user) {
      throw new Error("Invalid Credentials");
    }
    //error ni aaya means credentials shi tha aur user mila db.json mai
    //ab iss user ko cookies mai set krenge
    await setSessionCookie({ name: user.name, email: user.email, id: user.id });
  } catch (error) {
    throw error;
  }

  redirect("/contact");
}

export async function logoutAction() {
  await deleteSessionCookie();
  redirect("/login");
}

export async function RegisterAction(prevState: any, formData: FormData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const password = formData.get("password");

  const userExist = await axios.get(
    `${API_URL}/users?email=${formData.get("email")}`
  );

  if (userExist.data.length > 0) {
    return { error: "User already exists" };
  }

  try {
    const response = await axios.post(`${API_URL}/users`, {
      name,
      email,
      password,
    });

    const registeredUser: UserType = response.data;

    const payloadForCookie = {
      name: registeredUser.name,
      email: registeredUser.email,
      id: registeredUser.id,
    };
    await setSessionCookie(payloadForCookie);
    return { success: true };
  } catch (error) {
    return { error: `Error while registering ${error}` };
  }
}

export async function DeleteAccountAction(prevState: any, formData: FormData) {
  const userId = formData.get("id");
  try {
    const deletedAccount = await axios.delete(`${API_URL}/users/${userId}`);
    if (deletedAccount) {
      // Delete all contacts for this user first
      await deleteAllContactWithUserId(userId as string);
      // Delete the session cookie after successful account deletion
      await deleteSessionCookie();
      return { success: true };
    }
  } catch (error) {
    console.log("Error deleting account: ", error);
    return { error: "Failed to delete account" };
  }
}
