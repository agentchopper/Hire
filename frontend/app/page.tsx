import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin, ShieldCheck, Sparkles, Star } from "lucide-react";
import { DemoRoleSwitcher } from "@/components/auth/demo-role-switcher";
import { BrandMark } from "@/components/layout/brand-mark";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const artisanImage = "https://images.pexels.com/photos/19823776/pexels-photo-19823776.jpeg?auto=compress&cs=tinysrgb&w=1400";

const proofPoints = [
  "Phone-first trust checks",
  "Local talent, clear briefs",
  "A conversation before a commitment",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
        <BrandMark />
        <nav className="hidden items-center gap-7 text-sm font-semibold text-muted-foreground md:flex" aria-label="Main navigation">
          <a href="#how-it-works" className="transition-colors hover:text-foreground">How it works</a>
          <a href="#trust" className="transition-colors hover:text-foreground">Trust at every step</a>
          <Link href="/auth" className="text-foreground transition-colors hover:text-primary">Log in</Link>
        </nav>
        <Button asChild size="sm" className="rounded-full px-4">
          <Link href="/auth">Get started <ArrowRight aria-hidden="true" /></Link>
        </Button>
      </header>

      <section className="relative mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-16 lg:px-10 lg:pt-20">
        <div className="pointer-events-none absolute -right-32 -top-20 size-96 rounded-full bg-accent/60 blur-3xl" aria-hidden="true" />
        <div className="grid items-center gap-12 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16">
          <div className="relative z-10 max-w-xl">
            <Badge variant="outline" className="mb-6 gap-2 rounded-full border-primary/20 bg-white/70 px-3 py-1.5 text-primary">
              <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
              A more human marketplace for India
            </Badge>
            <h1 className="text-display max-w-2xl text-5xl leading-[1.03] text-foreground sm:text-6xl lg:text-[4.65rem]">
              Good work begins with a better <span className="text-primary">conversation.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-muted-foreground sm:text-xl">
              KaamSetu connects thoughtful clients with verified independent professionals — with enough context to make the first yes feel easy.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="rounded-full px-6 shadow-lg shadow-primary/15">
                <Link href="/auth?mode=register">Find the right person <ArrowRight aria-hidden="true" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full bg-white/60 px-6">
                <Link href="/auth?mode=register&role=freelancer">Offer your craft</Link>
              </Button>
            </div>
            <div className="mt-9 grid gap-3 text-sm text-muted-foreground sm:grid-cols-3 sm:gap-4">
              {proofPoints.map((point) => (
                <div key={point} className="flex items-start gap-2">
                  <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"><Check className="size-3" aria-hidden="true" /></span>
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-h-[31rem] lg:min-h-[39rem]">
            <div className="absolute inset-x-3 top-2 h-[88%] overflow-hidden rounded-[2rem] bg-primary/10 sm:inset-x-8 lg:inset-x-0">
              <Image
                src={artisanImage}
                alt="Skilled Indian artisan at work; Candid Baba on Pexels"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 52vw"
                className="object-cover grayscale-[18%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#152033]/70 via-transparent to-transparent" />
              <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between gap-4 text-white">
                <div>
                  <p className="text-eyebrow text-white/70">Proof over promises</p>
                  <p className="mt-2 max-w-xs font-heading text-xl font-bold leading-tight">A marketplace built around the work, not just the pitch.</p>
                </div>
                <div className="hidden size-12 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur sm:flex"><Sparkles className="size-5" aria-hidden="true" /></div>
              </div>
            </div>

            <Card className="absolute left-0 top-12 w-48 border-white/60 bg-white/90 shadow-2xl shadow-primary/15 backdrop-blur sm:left-3 sm:w-56 lg:-left-8">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-secondary text-primary"><ShieldCheck className="size-4" aria-hidden="true" /></span>
                  <Badge className="bg-[#e8f5ef] text-success hover:bg-[#e8f5ef]">Verified</Badge>
                </div>
                <p className="mt-4 font-heading text-sm font-bold">Trust you can see</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">Identity, work history, and client reviews in one place.</p>
              </CardContent>
            </Card>

            <Card className="absolute bottom-0 right-0 w-60 border-white/70 bg-white/95 shadow-2xl shadow-primary/15 backdrop-blur sm:right-4 lg:-right-7">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-accent text-accent-foreground"><Star className="size-4 fill-current" aria-hidden="true" /></span>
                  <div><p className="font-heading text-sm font-bold">4.9 average</p><p className="text-xs text-muted-foreground">from completed projects</p></div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-muted-foreground"><MapPin className="size-3.5 text-primary" aria-hidden="true" /> 18 cities and growing</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="trust" className="border-y border-border bg-white/75">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-3 lg:px-10 lg:py-12">
          <div className="lg:col-span-1"><p className="text-eyebrow text-primary">Designed for the in-between</p><h2 className="mt-3 max-w-sm text-display text-2xl sm:text-3xl">Not a directory. Not a bidding war.</h2></div>
          <div className="grid gap-6 sm:grid-cols-3 lg:col-span-2">
            {[{ icon: ShieldCheck, title: "Trust has a trail", text: "Phone verification, proof review, and a clear profile history." }, { icon: Star, title: "Work gets context", text: "See past work and reviews before you ask for a quote." }, { icon: MapPin, title: "India, by default", text: "Budgets in rupees, local context, and people who understand the market." }].map(({ icon: Icon, title, text }) => <div key={title}><Icon className="size-5 text-primary" aria-hidden="true" /><h3 className="mt-4 font-heading font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></div>)}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <div className="max-w-xl"><p className="text-eyebrow text-primary">Two sides, one rhythm</p><h2 className="mt-3 text-display text-3xl sm:text-4xl">Start where your work starts.</h2><p className="mt-4 text-lg leading-8 text-muted-foreground">Whether you need a collaborator or want to be found for the work you do best, the first step is simple.</p></div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <Card className="group overflow-hidden border-border bg-[#eef3fb] transition-colors hover:border-primary/40"><CardContent className="flex min-h-60 flex-col justify-between p-7"><div><Badge className="bg-primary text-primary-foreground">For clients</Badge><h3 className="mt-5 text-display text-2xl">Browse with confidence. Brief with clarity.</h3><p className="mt-3 max-w-md text-muted-foreground">Find a person whose work feels right, then start with a conversation — not a formality.</p></div><Button asChild variant="link" className="mt-8 w-fit px-0 text-primary"><Link href="/auth?mode=register&role=client">I need work done <ArrowRight aria-hidden="true" /></Link></Button></CardContent></Card>
          <Card className="group overflow-hidden border-0 bg-[#152033] text-white transition-colors hover:bg-[#1e2d44]"><CardContent className="flex min-h-60 flex-col justify-between p-7"><div><Badge className="bg-accent text-accent-foreground hover:bg-accent">For freelancers</Badge><h3 className="mt-5 text-display text-2xl">Let the right work find you.</h3><p className="mt-3 max-w-md text-white/70">Show the work you are proud of, build trust once, and spend your energy on the project.</p></div><Button asChild variant="link" className="mt-8 w-fit px-0 text-white"><Link href="/auth?mode=register&role=freelancer">I offer a service <ArrowRight aria-hidden="true" /></Link></Button></CardContent></Card>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-10 lg:pb-24"><DemoRoleSwitcher /></section>
      <footer className="border-t border-border bg-white/60"><div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-7 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10"><BrandMark compact /><span>Fictional prototype · Built for a clearer way to work together.</span></div></footer>
    </main>
  );
}
