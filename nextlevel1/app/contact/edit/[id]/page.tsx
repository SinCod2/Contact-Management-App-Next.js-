import ContactNewForm from "@/app/_components/ContactNewForm";
import { updateContactAction } from "@/app/actions/contact";
import { getContactById } from "@/app/api/contact";
import { use } from "react";

export default  function Edit({params}:{params:Promise<{id:string}>}){
  const {id} = use(params);
  const contact = use(getContactById(id))
  return <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md ">
  <h1 className="text-2xl font-bold mb-6">Edit Contact</h1>
  <ContactNewForm action={updateContactAction} contact={contact}/>
  </div>
  }