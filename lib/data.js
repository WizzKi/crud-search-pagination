import { PrismaClient } from "@prisma/client";
import { resolve } from "styled-jsx/css";

const prisma = new PrismaClient();

const ITEMS_PER_PAGE = 5;

export const getContacts = async (query, currentPage) => {
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;
  try {
    await new Promise((resolve) => setTimeout(resolve, 3000));
    const contacts = await prisma.contact.findMany({
      skip: offset,
      take: ITEMS_PER_PAGE,
      where: {
        OR: [
          {
            name: {
              contains: query,
            },
          },
          {
            phone: {
              contains: query,
            },
          },
        ],
      },
    });
    return contacts;
  } catch (error) {
    throw new Error("Failed to fetch contacts: " + error);
  }
};

export const getContactsById = async (id) => {
  try {
    const contact = await prisma.contact.findUnique({
      where: { id },
    });
    return contact;
  } catch (error) {
    throw new Error("Failed to fetch contacts: " + error);
  }
};

export const getContactsPages = async (query) => {
  try {
    const contacts = await prisma.contact.count({
      where: {
        OR: [
          {
            name: {
              contains: query,
            },
          },
          {
            phone: {
              contains: query,
            },
          },
        ],
      },
    });
    const totalPages = Math.ceil(Number(contacts) / ITEMS_PER_PAGE);
    return totalPages;
  } catch (error) {
    throw new Error("Failed to fetch contacts: " + error);
  }
};
