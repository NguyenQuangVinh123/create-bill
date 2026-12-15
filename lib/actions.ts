"use server";
import { prisma } from "@/lib/prisma";
import { fromDateTimeLocalVN } from "@/lib/utils";
import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";

async function resolveCustomerId(raw: FormDataEntryValue | null): Promise<number | null> {
  if (raw == null || String(raw).trim() === "") {
    return null;
  }

  const text = String(raw).trim();
  const asNumber = Number(text);

  if (Number.isInteger(asNumber) && asNumber > 0) {
    const byId = await prisma.customer.findUnique({ where: { id: asNumber } });
    if (byId) return byId.id;
  }

  const byName = await prisma.customer.findFirst({
    where: { name: { equals: text, mode: "insensitive" } },
  });
  if (byName) return byName.id;

  try {
    const created = await prisma.customer.create({ data: { name: text } });
    return created.id;
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "P2002"
    ) {
      const again = await prisma.customer.findFirst({
        where: { name: { equals: text, mode: "insensitive" } },
      });
      return again?.id ?? null;
    }
    throw error;
  }
}

export const saveContactIncome = async (prevSate: any, formData: FormData) => {
  let customerId: number | null;
  try {
    customerId = await resolveCustomerId(formData.get("customerId"));
  } catch (error) {
    console.error("Failed to resolve customer:", error);
    return { message: "Failed to create contact" };
  }

  if (customerId == null) {
    return { message: "Vui lòng chọn hoặc nhập tên khách hàng" };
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
