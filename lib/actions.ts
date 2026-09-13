"use server";
import { prisma } from "@/lib/prisma";
import { fromDateTimeLocalVN } from "@/lib/utils";
import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";

export const saveContactIncome = async (prevSate: any, formData: FormData) => {
  const getListCustomer = await prisma.customer.findMany()
  const listNameCustomer = getListCustomer.map(i => i.id)
  let customerId = Number(formData.get("customerId"))
  if(!listNameCustomer.includes(customerId)) {
    const res = await prisma.customer.create({
      data: {
        name: formData.get("customerId") as string
      }
    })
    customerId = res.id
  }

  try {
    await prisma.contactIncome.create({
      data: {
        customerId: customerId,
        note: formData.get("note") as string || "",
      },
    });
  } catch (error) {
    return { message: "Failed to create contact" };
  }
  revalidatePath("/contacts");
  revalidateTag("contacts");
  redirect("/contacts");
};

export const updateContactIncome = async (
  prevState: { message?: string } | null,
  formData: FormData
) => {
  const id = Number(formData.get("id"));
  const note = (formData.get("note") as string) || "";
  const dateCreated = formData.get("dateCreated") as string;

  if (!id || !dateCreated) {
    return { message: "Dữ liệu không hợp lệ" };
  }

  try {
    await prisma.contactIncome.update({
      where: { id },
      data: {
        note,
        dateCreated: fromDateTimeLocalVN(dateCreated),
      },
    });
  } catch (error) {
    return { message: "Không thể cập nhật bill" };
  }

  revalidatePath("/contacts");
  revalidateTag("contacts");
  redirect("/contacts");
};

export const deleteContactIncome = async (id: number) => {
  try {
    await prisma.contactIncome.delete({
      where: { id },
    });
  } catch (error) {
    console.error("Failed to delete contact:", error);
    throw new Error("Failed to delete contact");
  }
  revalidatePath("/contacts");
  revalidateTag("contacts");
};
