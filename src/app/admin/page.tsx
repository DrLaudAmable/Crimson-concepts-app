import { redirect } from "next/navigation";
import { isAdminAuthed } from "@/lib/adminAuth";

export default function AdminRoot() {
  redirect(isAdminAuthed() ? "/admin/clients" : "/admin/login");
}
