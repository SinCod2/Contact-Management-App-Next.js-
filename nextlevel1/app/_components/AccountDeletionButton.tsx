"use client";
import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FiTrash2 } from "react-icons/fi";

export default function AccountDeletionButton({
  action,
  userId,
}: {
  action: (prevState: any, formData: FormData) => Promise<any>;
  userId: string;
}) {
  const [state, formAction] = useActionState(action, null);
  const router = useRouter();

  useEffect(() => {
    if (state?.success) {
      router.refresh();
      router.push("/login");
    }
  }, [state, router]);

  return (
    <form action={formAction}>
      <input type="hidden" value={userId} name="id" />
      <button
        onClick={(e) => {
          if (!confirm("Are you sure you want to delete this Account")) {
            e.preventDefault();
          }
        }}
        className="flex items-center gap-2 px-3 text-red-600 hover:bg-red-100 rounded-md hover:border-red-400 border-red-300 border py-1"
        type="submit"
      >
        <FiTrash2 className="text-red-500 text-lg" /> Delete Account
      </button>
    </form>
  );
}
