import KanbanBoard from "@/app/components/kanbanBoard";

export default function ProjectDetails() {
  return (
    <div>
      <h1 className="p-5 text-xl">Project Board</h1>
      <KanbanBoard />
    </div>
  );
}