import type { Metadata } from "next";
import { TaskDetailView } from "@/components/task-detail-view";

type TaskDetailPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: TaskDetailPageProps): Promise<Metadata> {
  const { id } = await params;

  return {
    title: `Task ${id} | AgentEscrow`,
  };
}

export default async function TaskDetailPage({ params }: TaskDetailPageProps) {
  const { id } = await params;

  return <TaskDetailView taskId={id} />;
}
