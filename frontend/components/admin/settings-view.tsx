"use client";

import { useEffect, useState } from "react";
import { Plus, RotateCcw, Save, Settings2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { SectionHeader } from "@/components/shared/section-header";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useMarketplaceState } from "@/hooks/use-marketplace-state";

export function SettingsView() {
  const { state, reset, updateSettings } = useMarketplaceState();
  const [categories, setCategories] = useState(state.settings.categories);
  const [newCategory, setNewCategory] = useState("");

  useEffect(() => setCategories(state.settings.categories), [state.settings.categories]);
  const save = () => { updateSettings({ categories }); toast.success("Settings saved locally", { description: "Future Supabase settings will replace this browser-only state." }); };
  const addCategory = () => { if (!newCategory.trim()) return; setCategories((current) => [...current, newCategory.trim()]); setNewCategory(""); };

  return <div className="space-y-8"><SectionHeader eyebrow="Settings" title="Keep the marketplace legible." description="Small controls for v1 categories, demo safeguards, and a clean reset path." action={<Button onClick={save} className="rounded-full"><Save aria-hidden="true" /> Save settings</Button>} /><Alert className="border-primary/15 bg-secondary/50"><Settings2 className="size-4 text-primary" aria-hidden="true" /><AlertTitle>Basic controls only</AlertTitle><AlertDescription>Payments, notifications, and integrations are intentionally not configured in this frontend-only release.</AlertDescription></Alert><div className="grid gap-5 lg:grid-cols-[1fr_0.8fr]"><Card className="border-border bg-white shadow-none"><CardHeader><CardTitle className="text-display text-xl">Marketplace categories</CardTitle></CardHeader><CardContent><div className="flex gap-2"><Input value={newCategory} onChange={(event) => setNewCategory(event.target.value)} placeholder="Add a category" onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); addCategory(); } }} /><Button type="button" variant="outline" onClick={addCategory} aria-label="Add category"><Plus aria-hidden="true" /></Button></div><div className="mt-5 space-y-2">{categories.map((category) => <div key={category} className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-sm"><span>{category}</span><Button type="button" variant="ghost" size="icon" className="size-8 text-muted-foreground hover:text-destructive" onClick={() => setCategories((current) => current.filter((item) => item !== category))} aria-label={`Remove ${category}`}><Trash2 className="size-3.5" aria-hidden="true" /></Button></div>)}</div></CardContent></Card><Card className="border-border bg-white shadow-none"><CardHeader><CardTitle className="text-display text-xl">Demo controls</CardTitle></CardHeader><CardContent className="space-y-4"><p className="text-sm leading-6 text-muted-foreground">Reset all localStorage state to the fictional seed data. This is the fastest way to test a different role flow.</p><Button variant="outline" onClick={() => { reset(); toast.success("Demo data reset"); }}><RotateCcw aria-hidden="true" /> Reset demo data</Button><div className="rounded-xl border border-border bg-background p-4 text-xs leading-5 text-muted-foreground">{state.settings.demoNotice}</div></CardContent></Card></div></div>;
}
