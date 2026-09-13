"use client";

import { updateContactIncome } from "@/lib/actions";
import { toDateTimeLocalVN } from "@/lib/utils";
import Link from "next/link";
import { useFormState, useFormStatus } from "react-dom";

function SaveButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full py-3 text-white bg-blue-500 hover:bg-blue-600 focus:ring-4 focus:ring-blue-300 rounded-md transition-all duration-300 ease-in-out disabled:opacity-50"
    >
      {pending ? "Đang lưu..." : "Lưu"}
    </button>
  );
}

export default function EditContactForm({
  contact,
}: {
  contact: {
    id: number;
    note: string | null;
    dateCreated: Date | string;
    customer: { name: string };
  };
}) {
  const [state, formAction] = useFormState(updateContactIncome, null);

  return (
    <form
      action={formAction}
      className="w-full max-w-sm mx-auto flex flex-col gap-4 p-4"
    >
      <h1 className="text-lg font-semibold text-center">
        Sửa bill #{contact.id}
      </h1>
      <p className="text-sm text-gray-600 text-center">
        Khách: {contact.customer.name}
      </p>
      {state?.message && (
        <p className="text-sm text-red-600 text-center">{state.message}</p>
      )}
      <input type="hidden" name="id" value={contact.id} />
      <div>
        <label htmlFor="note" className="block text-sm font-medium text-gray-900">
          Note
        </label>
        <input
          type="text"
          name="note"
          id="note"
          defaultValue={contact.note ?? ""}
          className="mt-1 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block w-full p-3"
        />
      </div>
      <div>
        <label
          htmlFor="dateCreated"
          className="block text-sm font-medium text-gray-900"
        >
          Ngày tạo
        </label>
        <input
          type="datetime-local"
          name="dateCreated"
          id="dateCreated"
          required
          defaultValue={toDateTimeLocalVN(contact.dateCreated)}
          className="mt-1 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block w-full p-3"
        />
      </div>
      <SaveButton />
      <Link href="/contacts" className="text-center text-sm text-blue-600 hover:underline">
        Quay lại
      </Link>
    </form>
  );
}
