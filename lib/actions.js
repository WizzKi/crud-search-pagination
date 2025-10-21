"use server";

import { z } from "zod";
import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const prisma = new PrismaClient();

const ContactSchema = z.object({
  name: z.string().min(8, "Name must be at least 8 characters"),
  phone: z.string().min(10, "Phone number must be at least 10 numbers"),
});

export const saveContact = async (prevState, formData) => {
  console.log("FormData received:", Object.fromEntries(formData));
  const validateFields = ContactSchema.safeParse(
    Object.fromEntries(formData.entries())
  );
  console.log("Validation result:", validateFields);

  if (!validateFields.success) {
    return {
      Error: validateFields.error.flatten().fieldErrors,
    };
    console.log(
      "Validation failed:",
      validateFields.error.flatten().fieldErrors
    );
  }
  try {
    console.log("Attempting to create contact...");
    const result = await prisma.contact.create({
      data: {
        name: validateFields.data.name,
        phone: validateFields.data.phone,
      },
    });
    console.log("Contact created:", result);
  } catch (error) {
    console.error("Error creating contact:", error);
    return { message: "Failed to create contact" };
  }

  revalidatePath("/contacts");
  redirect("/contacts");
};

export const UpdateContact = async (id, prevState, formData) => {
  console.log("FormData received:", Object.fromEntries(formData));
  const validateFields = ContactSchema.safeParse(
    Object.fromEntries(formData.entries())
  );
  console.log("Validation result:", validateFields);

  if (!validateFields.success) {
    return {
      Error: validateFields.error.flatten().fieldErrors,
    };
    console.log(
      "Validation failed:",
      validateFields.error.flatten().fieldErrors
    );
  }
  try {
    console.log("Attempting to update contact...");
    const result = await prisma.contact.update({
      where: { id },
      data: {
        name: validateFields.data.name,
        phone: validateFields.data.phone,
      },
    });
    console.log("Contact created:", result);
  } catch (error) {
    console.error("Error creating contact:", error);
    return { message: "Failed to create contact" };
  }

  revalidatePath("/contacts");
  redirect("/contacts");
};

export const deleteContact = async (id, prevState, formData) => {
  try {
    console.log("Attempting to delete contact...");
    const result = await prisma.contact.delete({
      where: { id },
    });
    console.log("Contact deleted:", result);
  } catch (error) {
    console.error("Error deleting contact:", error);
    return { message: "Failed to delete contact" };
  }

  revalidatePath("/contacts");
};
