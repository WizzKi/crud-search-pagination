import ContactsTable from "@/components/ContactsTable";
import Search from "@/components/Search";
import { CreateButton } from "@/components/Button";
import { getContactsPages } from "@/lib/data";
import Pagination from "@/components/Pagination";
import { Suspense } from "react";
import SKeletonTable from "@/components/Skeleton";

const Contacts = async ({ searchParams }) => {
  const query = searchParams?.query || "";
  const currentPage = Number(searchParams?.page || 1);

  const totalPages = await getContactsPages(query);
  return (
    <div className="max-w-screen-md mx-auto mt-5">
      <div className="flex items-center justify-between gap-1 mb-5">
        <Search />
        <CreateButton />
      </div>
      <Suspense key={query + currentPage} fallback={<SKeletonTable />}>
        <ContactsTable query={query} currentPage={currentPage} />
      </Suspense>
      <div className="flex justify-center mt-4">
        <Pagination totalPages={totalPages} />
      </div>
    </div>
  );
};

export default Contacts;
