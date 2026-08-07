"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, LockKeyhole, ShieldCheck } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileDropzone } from "@/components/onboarding/file-dropzone";
import { kycSchema, type KycInput } from "@/lib/validation";
import type { KycRecord, UploadedAsset } from "@/lib/types";

export function KycForm({ record, onSave, onSubmit, submitLabel = "Submit for review" }: { record: KycRecord; onSave: (input: KycInput & { proof: UploadedAsset | null }) => void; onSubmit: (input: KycInput & { proof: UploadedAsset | null }) => void; submitLabel?: string }) {
  const form = useForm<KycInput>({ resolver: zodResolver(kycSchema), defaultValues: { legalName: record.legalName, address: record.address, documentType: record.documentType, documentNumber: record.documentNumber }, mode: "onBlur" });
  const proof = form.watch("documentType") ? record.proof : record.proof;

  useEffect(() => { form.reset({ legalName: record.legalName, address: record.address, documentType: record.documentType, documentNumber: record.documentNumber }); }, [form, record.address, record.documentNumber, record.documentType, record.legalName]);

  const buildPayload = (values: KycInput) => ({ ...values, proof: record.proof });
  const locked = record.isLocked;

  return (
    <form onSubmit={form.handleSubmit((values) => onSubmit(buildPayload(values)))} className="space-y-5" noValidate>
      <Alert className="border-primary/15 bg-secondary/50"><ShieldCheck className="size-4 text-primary" aria-hidden="true" /><AlertTitle>Lightweight verification</AlertTitle><AlertDescription>We compare the details you enter with the proof document. Approved records are locked for trust and can only be reopened by an admin.</AlertDescription></Alert>
      {record.status === "rejected" && <Alert variant="destructive"><AlertCircle className="size-4" aria-hidden="true" /><AlertTitle>Resubmission needed</AlertTitle><AlertDescription>{record.reviewerNote ?? "Please check your details and submit again."}</AlertDescription></Alert>}
      {locked && <div className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm font-semibold text-muted-foreground"><LockKeyhole className="size-4" aria-hidden="true" /> This KYC record is locked after approval.</div>}
      <fieldset disabled={locked} className="space-y-5 disabled:opacity-70"><div className="grid gap-5 sm:grid-cols-2"><div className="space-y-2"><Label htmlFor="legalName">Legal name</Label><Input id="legalName" {...form.register("legalName")} aria-describedby="legalName-error" />{form.formState.errors.legalName && <p id="legalName-error" className="text-sm text-destructive">{form.formState.errors.legalName.message}</p>}</div><div className="space-y-2"><Label htmlFor="documentType">Proof type</Label><Select value={form.watch("documentType")} onValueChange={(value) => form.setValue("documentType", value, { shouldValidate: true })}><SelectTrigger id="documentType"><SelectValue placeholder="Choose proof type" /></SelectTrigger><SelectContent><SelectItem value="Aadhaar">Aadhaar</SelectItem><SelectItem value="PAN">PAN</SelectItem><SelectItem value="Driving Licence">Driving Licence</SelectItem><SelectItem value="Passport">Passport</SelectItem></SelectContent></Select>{form.formState.errors.documentType && <p className="text-sm text-destructive">{form.formState.errors.documentType.message}</p>}</div></div><div className="space-y-2"><Label htmlFor="address">Current address</Label><Input id="address" placeholder="Flat, street, city, state" {...form.register("address")} />{form.formState.errors.address && <p className="text-sm text-destructive">{form.formState.errors.address.message}</p>}</div><div className="space-y-2"><Label htmlFor="documentNumber">Document number</Label><Input id="documentNumber" placeholder="Enter the number shown on your proof" {...form.register("documentNumber")} />{form.formState.errors.documentNumber && <p className="text-sm text-destructive">{form.formState.errors.documentNumber.message}</p>}</div><div className="space-y-2"><Label>Proof document</Label><FileDropzone kind="kyc-proof" value={proof} onChange={(asset, error) => { if (error) form.setError("documentNumber", { message: error }); else onSave({ ...form.getValues(), proof: asset }); }} /></div></fieldset>
      {!locked && <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end"><Button type="button" variant="outline" onClick={() => onSave({ ...form.getValues(), proof })}>Save draft</Button><Button type="submit">{submitLabel}</Button></div>}
    </form>
  );
}
