import { ReactNode } from "react";

export type Priority = "LOW" | "MEDIUM" | "HIGH";

export type FilterStatus = "all" | "active" | "completed";
export type FilterPriority = "all" | Priority;

export interface TodoProps {
  id: string;
  title: string;
  isCompleted: boolean;
  priority: Priority;
  dueDate?: Date | string | null;
  createdAt?: Date | string;
}

export interface InputProps {
  name: string;
  type: string;
  placeholder?: string;
  value?: string;
}

export interface FormProps {
  children: ReactNode;
  action: (
    formData: FormData
  ) => void | Promise<void | { error?: string; success?: boolean }>;
  className?: string;
  onSubmit?: () => void;
}

export interface ButtonProps {
  type?: "button" | "submit" | "reset";
  text: string | ReactNode;
  onClick?: () => void;
  actionButton?: boolean;
  bgColor?: string;
}
