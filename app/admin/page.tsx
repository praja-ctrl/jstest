import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { readContent } from "@/lib/store";
import Editor from "./Editor";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdmin())) redirect("/admin/login");
  const content = await readContent();
  return <Editor initial={content} />;
}
