import ContactNewForm from "@/app/_components/ContactNewForm";
import { createContactAction } from "@/app/actions/contact";

export default function ContactNewPage(){
return <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md ">
<h1 className="text-2xl font-bold mb-6">Create New Contact</h1>
<ContactNewForm action={createContactAction}/>
</div>
}