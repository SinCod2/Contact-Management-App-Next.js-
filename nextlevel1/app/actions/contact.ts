"use server"
import { revalidatePath } from "next/cache";
import { createContact, deleteContact, updateContact } from "../api/contact";
import { getSessionCookie } from "../_lib/session";
import { ContactType } from "../_types/contact";
import axios from "axios";

const API_URL = "http://localhost:3001";


//server functions hamesha async hota hai
export async function deleteContactAction(prevState:any,formData:FormData){
   const id = formData.get("id") as string;
   try {
    await deleteContact(id);
    revalidatePath("/contact");// /contact path ka cache clear krke firr refresh krke jo deleted hai unhe hata ke jo bache hain unhe show krega
    return{success:true}
   } catch (error) {
    console.log("Error deleting contact ",error);
    return{error:"Failed to delete contact"}
   }
   
}


export async function deleteAllContactWithUserId(userId:string){
  try{
   // First, get all contacts for this user
   const response = await axios.get(`${API_URL}/contacts?userId=${userId}`);
   const userContacts = response.data;
   
   // Delete each contact
   const deletePromises = userContacts.map((contact: ContactType) => 
     axios.delete(`${API_URL}/contacts/${contact.id}`)
   );
   
   await Promise.all(deletePromises);
   return {success:true}
  }
  catch(error){
   console.log("Error deleting the contacts using userId", error)
   return {error:"Error deleting the contacts using userId"}
  }
}

export async function createContactAction(prevState:any,formData:FormData){
   
   if(!formData){
      return {error:"Form data is missing"}
   }
   const user = await getSessionCookie();
   const newContact:ContactType = {
      name:formData.get("name") as string,
      email:formData.get("email") as string,
      userId:user?.id,}
   try {
      await createContact(newContact);
      revalidatePath("/contact");
      //redirect("/contact");
      return {success:true}

   } catch (error) {
      console.log("Error creating contact ",error)
      return {error:"creating of contact failed"}
   }
   
}

export async function updateContactAction(prevState:any,formData:FormData){
   
   
   const user = await getSessionCookie();
   const id = formData.get("id") as string;
   const newContact:ContactType = {
      name:formData.get("name") as string,
      email:formData.get("email") as string,
      userId:user?.id,}
   
   try {
      await updateContact(id,newContact);
      revalidatePath("/contact");
      //redirect("/contact");
      return {success:true}

   } catch (error) {
      console.log("Error updating contact ",error)
      return {error:"updation of contact failed"}
   }
   
}