"use server";

import { auth } from "@/lib/auth";
import prisma from "@/utils/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";

async function getCurrentUserId() {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }
  return session.user.id;
}

const priorityEnum = z.enum(["LOW", "MEDIUM", "HIGH"]);

const createSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  priority: priorityEnum.default("MEDIUM"),
  dueDate: z
    .string()
    .optional()
    .transform((v) => (v && v.trim() ? new Date(v) : null)),
});

const editSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  priority: priorityEnum,
  dueDate: z
    .string()
    .optional()
    .transform((v) => (v && v.trim() ? new Date(v) : null)),
});

export async function createTodo(formData: FormData) {
  const userId = await getCurrentUserId();

  const parsed = createSchema.safeParse({
    title: (formData.get("input") as string)?.trim(),
    priority: (formData.get("priority") as string) || "MEDIUM",
    dueDate: (formData.get("dueDate") as string) || undefined,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const { title, priority, dueDate } = parsed.data;

  await prisma.todo.create({
    data: {
      title,
      priority,
      dueDate,
      userId,
    },
  });

  revalidatePath("/");
  return { success: true };
}

// export async function changeStatus(formData: FormData) {
//   const userId = await getCurrentUserId();
//   const inputId = formData.get("inputId") as string;

//   const todo = await prisma.todo.findFirst({
//     where: { id: inputId, userId },
//   });

//   if (!todo) {
//     return { error: "Todo not found" };
//   }

//   await prisma.todo.update({
//     where: { id: inputId },
//     data: { isCompleted: !todo.isCompleted },
//   });

//   revalidatePath("/");
//   return { success: true };
// }


export async function changeStatus(formData: FormData): Promise<void> {
  const userId = await getCurrentUserId();
  const inputId = formData.get("inputId") as string;

  const todo = await prisma.todo.findFirst({
    where: { id: inputId, userId },
  });

  if (!todo) {
    return;
  }

  await prisma.todo.update({
    where: { id: inputId },
    data: { isCompleted: !todo.isCompleted },
  });

  revalidatePath("/");
}


export async function editTodo(formData: FormData) {
  const userId = await getCurrentUserId();
  const inputId = formData.get("inputId") as string;

  const parsed = editSchema.safeParse({
    title: (formData.get("newTitle") as string)?.trim(),
    priority: (formData.get("priority") as string) || "MEDIUM",
    dueDate: (formData.get("dueDate") as string) || undefined,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const todo = await prisma.todo.findFirst({
    where: { id: inputId, userId },
  });

  if (!todo) {
    return { error: "Todo not found" };
  }

  await prisma.todo.update({
    where: { id: inputId },
    data: {
      title: parsed.data.title,
      priority: parsed.data.priority,
      dueDate: parsed.data.dueDate,
    },
  });

  revalidatePath("/");
  return { success: true };
}

export async function deleteTodo(formData: FormData) {
  const userId = await getCurrentUserId();
  const inputId = formData.get("inputId") as string;

  const todo = await prisma.todo.findFirst({
    where: { id: inputId, userId },
  });

  if (!todo) {
    return { error: "Todo not found" };
  }

  await prisma.todo.delete({
    where: { id: inputId },
  });

  revalidatePath("/");
  return { success: true };
}

export async function getTodos() {
  const userId = await getCurrentUserId();

  return prisma.todo.findMany({
    where: { userId },
    select: {
      id: true,
      title: true,
      isCompleted: true,
      priority: true,
      dueDate: true,
      createdAt: true,
    },
    orderBy: [{ isCompleted: "asc" }, { priority: "desc" }, { createdAt: "desc" }],
  });
}
