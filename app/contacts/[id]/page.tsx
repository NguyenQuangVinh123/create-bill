import EditContactForm from "@/components/edit-contact-form";
import { getContactIncomeById } from "@/lib/data";
import { notFound } from "next/navigation";

export default async function EditContactPage({
  params,
}: {
  params: { id: string };
}) {
  const id = Number(params.id);
  if (!Number.isFinite(id)) {
    notFound();
  }

  const contact = await getContactIncomeById(id);
  if (!contact) {
    notFound();
  }

  return (
    <div className="max-w-screen-lg mx-auto mt-5">
      <EditContactForm contact={contact} />
    </div>
  );
}
