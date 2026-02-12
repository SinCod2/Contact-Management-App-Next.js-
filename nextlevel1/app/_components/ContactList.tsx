import Link from "next/link";
import { ContactType } from "../_types/contact";
import { FiEdit } from "react-icons/fi";
import DeleteButton from "./DeleteButton";
import { deleteContactAction } from "../actions/contact";

export default function ContactList({ contacts }: { contacts: ContactType[] }) {
  return (
    <div className="space-y-4 ">
      {contacts.map((contact) => (
        <div className="p-4 border-2 border-black rounded-lg" key={contact.id}>
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-lg font-semibold">{contact.name}</h2>
              <p>{contact.email}</p>
            </div>
            <div className="flex items-center self-center gap-3">
              <Link className="flex items-center gap-2 px-3 text-blue-600 hover:bg-blue-100 rounded-md hover:border-blue-400 border-blue-300 border py-1" href={`/contact/edit/${contact.id}`}><FiEdit className="text-blue-600"/>Edit</Link>
              <DeleteButton action={deleteContactAction} contact={contact}/>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

//json-server array mai hi data bhejta hai get krne pe
