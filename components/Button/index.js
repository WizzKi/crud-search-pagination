"use client";

import Link from "next/link";
import { IoAddSharp, IoPencil, IoTrashOutline } from "react-icons/io5";
import { useFormStatus } from "react-dom";
import clsx from "clsx";
import { deleteContact } from "@/lib/actions";

export const CreateButton = () => {
  return (
    <Link
      href="/contacts/create"
      className="inline-flex items-center space-x-1 text-white bg-blue-600 hover:bg-blue-700 px-3 py-[9px] rounded-sm text-sm"
    >
      <IoAddSharp size={20} />
      Create Contact
    </Link>
  );
};
export const EditButton = ({ id }) => {
  return (
    <Link
      href={`/contacts/edit/${id}`}
      className="rounded sm-border p-1 hover:bg-gray-100"
    >
      <IoPencil size={20} />
    </Link>
  );
};
export const DeleteButton = ({ id }) => {
  const DeleteContactWithId = deleteContact.bind(null, id);
  return (
    <form action={DeleteContactWithId}>
      <button className="rounded sm-border p-1 hover:bg-gray-100">
        <IoTrashOutline size={20} />
      </button>
    </form>
  );
};

export const SubmitButton = ({ label }) => {
  const { pending } = useFormStatus();
  const ClassName = clsx(
    "text-white bg-blue-700 hover:bg-blue-800 font-medium rounded-sm text-sm w-full px-5 py-3 text-center",
    {
      "opacity-50 cursor-progess": pending,
    }
  );
  return (
    <button type="submit" disabled={pending} className={ClassName}>
      {label === "save" ? (
        <span>{pending ? "Saving..." : "Save"}</span>
      ) : (
        <span>{pending ? "Updating..." : "Update"}</span>
      )}
    </button>
  );
};
