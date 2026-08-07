import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AdminNotFound() {
  return <div className="flex min-h-[60vh] items-center justify-center text-center"><div><p className="text-eyebrow text-primary">Admin console</p><h1 className="mt-3 text-display text-3xl">That console section is not here.</h1><Button asChild className="mt-6 rounded-full"><Link href="/admin">Back to Dashboard</Link></Button></div></div>;
}
