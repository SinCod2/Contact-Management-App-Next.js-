import ContactList from "../_components/ContactList";
import { getSessionCookie } from "../_lib/session";
import { getContacts } from "../api/contact";

export default async function ContactPage() {
  const user = await getSessionCookie(); //user mill gya jo currently loggedin hai
  if (!user) {
    return (
      <div className="text-center my-12 font-bold">
        Please{" "}
        <a href="/login" className="text-blue-600 hover:underline">
          login
        </a>{" "}
        to view contacts
      </div>
    );
  }
  const contacts = await getContacts(user?.id);
  if (!contacts || contacts.length === 0) {
    return (
      <div className="text-center my-12 font-bold">
        Please{" "}
        <a href="/contact/new" className="text-blue-600 hover:underline">
          Add a contact
        </a>{" "}
        to your contact list
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
<h1>Your Contacts</h1>
<a href="/contact/new" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md">Add Contact</a>

      </div>
      <ContactList contacts={contacts}/>
    </div>
  );
}

//<ContactList contacts={contacts}/> here contacts are passed as props to the <ContactList> component
