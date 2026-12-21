"use server";

import { auth } from "@/lib/auth";
import prisma from "@/utils/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";

// ========================================
// 1. AUTHENTICATION
// ========================================

async function getCurrentUserId(): Promise<string> {
  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  return session.user.id;
}

// ========================================
// 2. VALIDATION SCHEMAS
// ========================================

const priorityEnum = z.enum(["LOW", "MEDIUM", "HIGH"]);

const dueDateSchema = z
  .string()
  .optional()
  .transform((value) => (value?.trim() ? new Date(value) : null))
  .refine(
    (value) => value === null || !Number.isNaN(value.getTime()),
    "Please provide a valid due date",
  );

const createSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  priority: priorityEnum.default("MEDIUM"),
  dueDate: dueDateSchema,
});

const editSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  priority: priorityEnum,
  dueDate: dueDateSchema,
});

// ========================================
// 3. CREATE TODO
// ========================================

export async function createTodo(formData: FormData): Promise<void> {
  const userId = await getCurrentUserId();

  const parsed = createSchema.safeParse({
    title: (formData.get("input") as string)?.trim(),
    priority: (formData.get("priority") as string) || "MEDIUM",
    dueDate: (formData.get("dueDate") as string) || undefined,
  });

  if (!parsed.success) {
    return;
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
}

// ========================================
// 4. CHANGE TODO STATUS
// ========================================

export async function changeStatus(formData: FormData): Promise<void> {
  const userId = await getCurrentUserId();
  const inputId = formData.get("inputId");

  if (typeof inputId !== "string" || !inputId) {
    return;
  }

  const todo = await prisma.todo.findFirst({
    where: {
      id: inputId,
      userId,
    },
    select: {
      isCompleted: true,
    },
  });

  if (!todo) {
    return;
  }

  await prisma.todo.updateMany({
    where: {
      id: inputId,
      userId,
    },
    data: {
      isCompleted: !todo.isCompleted,
    },
  });

  revalidatePath("/");
}

// ========================================
// 5. EDIT TODO
// ========================================

export async function editTodo(formData: FormData): Promise<void> {
  const userId = await getCurrentUserId();
  const inputId = formData.get("inputId");

  if (typeof inputId !== "string" || !inputId) {
    return;
  }

  const parsed = editSchema.safeParse({
    title: (formData.get("newTitle") as string)?.trim(),
    priority: (formData.get("priority") as string) || "MEDIUM",
    dueDate: (formData.get("dueDate") as string) || undefined,
  });

  if (!parsed.success) {
    return;
  }

  const result = await prisma.todo.updateMany({
    where: {
      id: inputId,
      userId,
    },
    data: {
      title: parsed.data.title,
      priority: parsed.data.priority,
      dueDate: parsed.data.dueDate,
    },
  });

  if (result.count === 0) {
    return;
  }

  revalidatePath("/");
}

// ========================================
// 6. DELETE TODO
// ========================================

export async function deleteTodo(formData: FormData): Promise<void> {
  const userId = await getCurrentUserId();
  const inputId = formData.get("inputId");

  if (typeof inputId !== "string" || !inputId) {
    return;
  }

  await prisma.todo.deleteMany({
    where: {
      id: inputId,
      userId,
    },
  });

  revalidatePath("/");
}

// ========================================
// 7. GET TODOS
// ========================================

export async function getTodos() {
  const userId = await getCurrentUserId();

  return prisma.todo.findMany({
    where: {
      userId,
    },
    select: {
      id: true,
      title: true,
      isCompleted: true,
      priority: true,
      dueDate: true,
      createdAt: true,
    },
    orderBy: [
      { isCompleted: "asc" },
      { priority: "desc" },
      { createdAt: "desc" },
    ],
  });
}
