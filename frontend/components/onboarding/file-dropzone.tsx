"use client";

import { useRef, useState } from "react";
import { CheckCircle2, FileUp, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { AssetKind, UploadedAsset } from "@/lib/types";

const limits: Record<AssetKind, { label: string; accept: string; maxBytes: number }> = {
  "kyc-proof": { label: "PDF, JPG, or PNG up to 10 MB", accept: ".pdf,.jpg,.jpeg,.png", maxBytes: 10 * 1024 * 1024 },
  "test-video": { label: "MP4 or MOV up to 100 MB", accept: ".mp4,.mov,video/mp4,video/quicktime", maxBytes: 100 * 1024 * 1024 },
  "sample-work": { label: "PDF, JPG, PNG, or MP4 up to 100 MB", accept: ".pdf,.jpg,.jpeg,.png,.mp4", maxBytes: 100 * 1024 * 1024 },
};

export function FileDropzone({ kind, value, onChange }: { kind: AssetKind; value: UploadedAsset | null; onChange: (asset: UploadedAsset | null, error?: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const limit = limits[kind];

  const receiveFile = (file?: File) => {
    if (!file) return;
    if (file.size > limit.maxBytes) {
      onChange(null, `This file is larger than ${limit.label}.`);
      return;
    }
    onChange({ id: `asset-${Date.now()}`, kind, fileName: file.name, fileType: file.type || "application/octet-stream", fileSize: file.size, uploadedAt: new Date().toISOString(), status: "uploaded" });
  };

  return (
    <div className="space-y-2">
      <Input ref={inputRef} type="file" accept={limit.accept} className="sr-only" onChange={(event) => receiveFile(event.target.files?.[0])} />
      {value ? <div className="flex items-center justify-between gap-3 rounded-xl border border-success/25 bg-[#e8f5ef] p-4"><div className="flex min-w-0 items-center gap-3"><span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white text-success"><CheckCircle2 className="size-4" aria-hidden="true" /></span><div className="min-w-0"><p className="truncate text-sm font-semibold text-foreground">{value.fileName}</p><p className="text-xs text-muted-foreground">Mock upload complete · {Math.ceil(value.fileSize / 1024)} KB</p></div></div><Button type="button" variant="ghost" size="icon" onClick={() => onChange(null)} aria-label="Remove uploaded file"><X aria-hidden="true" /></Button></div> : <button type="button" onClick={() => inputRef.current?.click()} onDragEnter={() => setIsDragging(true)} onDragOver={(event) => { event.preventDefault(); setIsDragging(true); }} onDragLeave={() => setIsDragging(false)} onDrop={(event) => { event.preventDefault(); setIsDragging(false); receiveFile(event.dataTransfer.files?.[0]); }} className={cn("flex w-full flex-col items-center justify-center rounded-xl border border-dashed bg-background px-5 py-7 text-center transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2", isDragging ? "border-primary bg-secondary/60" : "border-border hover:border-primary/40 hover:bg-secondary/20")}><span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-primary"><FileUp className="size-5" aria-hidden="true" /></span><span className="mt-3 text-sm font-semibold text-foreground">Choose a file or drag it here</span><span className="mt-1 text-xs text-muted-foreground">{limit.label}</span></button>}
    </div>
  );
}
