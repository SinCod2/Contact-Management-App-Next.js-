import Image from "next/image";
import { getSessionCookie } from "./_lib/session";

export default async function Home() {
  const user = await getSessionCookie();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 pb-5 gap-5 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <div className="text-center">
        <h1 className="text-4xl font-bold">
          {user?.name} Welcome to{" "}
          <span className="text-green-400">Contact Manager</span>
        </h1>
        <p className="mt-2 text-lg text-gray-600">
          Manage your contacts easily and efficiently
        </p>
        </div>
        <Image
          src="/contactManager.png"
          alt="Contact Image"
          width={300}
          height={300}
          className="rounded-3xl shadow-lg"
        />
      
      <div className="text-center">
        <p className="mt-2 text-lg text-gray-600">
          Start managing your contacts today!
        </p>
      </div>
    </div>
  );
}
