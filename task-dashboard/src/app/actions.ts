"use server";

import { supabase } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

export async function getTasks() {
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching tasks:", error);
    return [];
  }

  return data;
}

export async function createTask(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const status = "Todo";

  const { error } = await supabase
    .from("tasks")
    .insert([{ title, description, status }]);

  if (error) {
    console.error("Error creating task:", error);
    throw new Error("Failed to create task");
  }

  revalidatePath("/");
}

export async function updateTaskStatus(taskId: string, newStatus: string) {
  const { error } = await supabase
    .from("tasks")
    .update({ status: newStatus })
    .eq("id", taskId);

  if (error) {
    console.error("Error updating task:", error);
    throw new Error("Failed to update task");
  }

  revalidatePath("/");
}
