
import RegisterForm from "@/app/_components/RegisterForm"
import { RegisterAction } from "@/app/actions/auth"
import Link from "next/link"
export default function RegisterPage(){
  return(<div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
    <h1 className="text-2xl font-bold mb-6">Register</h1>
    <RegisterForm action={RegisterAction}/>
    <p className="mt-4 text-center">Already have an account ? <Link className="text-blue-600 hover:underline" href="/login">Login</Link></p>
  </div>)
}