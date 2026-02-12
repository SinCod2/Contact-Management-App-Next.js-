import Link from "next/link";
import LogoutButton from "./LogoutButton";
import { getSessionCookie } from "../_lib/session";
import AccountDeletionButton from "./AccountDeletionButton";
import { DeleteAccountAction } from "../actions/auth";


export default async function Navbar() {
  const session = await getSessionCookie();

  
  return (
    <nav className="bg-white shadow-sm">
      <div className="container mx-auto p-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-blue-600 ">
          Contact Manager
        </Link>
        <div className="flex items-center space-x-4"> {session ? (<>

        <AccountDeletionButton action={DeleteAccountAction} userId={session.id}/>
        
        <Link href="/contact" className="hover:text-blue-600 mx-1">Contacts</Link>
        
         <LogoutButton /></>):(<><Link className="hover:text-blue-600 mr-5" href="/login">Login</Link><Link className="hover:text-blue-600 " href="/register">Register</Link></>)} </div>
      </div>
    </nav>
  );
}
