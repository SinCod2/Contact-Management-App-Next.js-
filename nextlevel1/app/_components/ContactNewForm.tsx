"use client";
import { useActionState, useEffect } from "react";
import { ContactType } from "../_types/contact";
import { useRouter } from "next/navigation";

export default function ContactNewForm({
  action,
  contact,
}: {
  action: (prevState: any, formData: FormData) => Promise<any>;
  contact?: ContactType;
}) {
  
  const [state, formAction] = useActionState(action, null);
  const router = useRouter();
  useEffect(()=>{
    if(state?.success){
router.push("/contact")
    }
  },[state,router])
  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="id" value={contact?.id} />
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Name
        </label>
        <input
          type="text"
          name="name"
          defaultValue={contact?.name || ""}
          placeholder="Name"
          required
          className="w-full block border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 px-3 py-2"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Email
        </label>
        <input
        defaultValue={contact?.email || ""}
          type="email"
          name="email"
          placeholder="Email"
          required
          className="w-full block border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 px-3 py-2"
        />
      </div>
     {state?.error && (<div className="text-red-500 text-sm">{state.error}</div>)}

      <button
        type="submit"
        className="w-full py-2 px-4 text-sm font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Save
      </button>
    </form>
  );
}
