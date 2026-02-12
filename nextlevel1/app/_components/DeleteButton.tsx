"use client";
import { FiTrash2 } from "react-icons/fi";
import { ContactType } from "../_types/contact";
import { useActionState } from "react";

export default function DeleteButton({
  contact,
  action,
}: {
  contact: ContactType;
  action: (prevState: any, formData: FormData) => Promise<any>;
}) {
  const [state, formAction] = useActionState(action, null);
  return (
    <form action={formAction}>
      <input type="hidden" value={contact?.id} name="id" />
      <button
        onClick={(e) => {
          if (!confirm("Are you sure you want to delete this contact")) {
            e.preventDefault();
          }
        }}
        className="flex items-center gap-2 px-3 text-red-600 hover:bg-red-100 rounded-md hover:border-red-400 border-red-300 border py-1"
        type="submit"
      >
        <FiTrash2 className="text-red-500 text-lg" /> Delete
      </button>
    </form>
  );
}
