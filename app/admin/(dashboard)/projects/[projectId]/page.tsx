import { ProjectEditor } from "@/components/admin/project-editor";

// No ids at build time: each editor page is a static shell made on first visit; the project loads in the browser.
export function generateStaticParams() {
  return [];
}

export default async function EditProject({ params }: { params: Promise<{ projectId: string }> }) {
  return <ProjectEditor id={(await params).projectId} />;
}
