import type { Metadata } from "next";
import { CreateTaskForm } from "@/components/create-task-form";

export const metadata: Metadata = {
  title: "Create Task | AgentEscrow",
};

export default function CreateTaskPage() {
  return <CreateTaskForm />;
}
