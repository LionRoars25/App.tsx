import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Megaphone, HeartHandshake, Scale, Users, FileText, Shield, Share2, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// --- Small helpers ---
const Section = ({ id, className = "", children }: React.PropsWithChildren<{ id?: string; className?: string }>) => (
  <section id={id} className={`scroll-mt-24 py-16 md:py-24 ${className}`}>{children}</section>
);

const Container = ({ className = "", children }: React.PropsWithChildren<{ className?: string }>) => (
  <div className={`mx-auto w-full max-w-7xl px-5 md:px-8 ${className}`}>{children}</div>
);

const FadeIn = ({ delay = 0, children }: React.PropsWithChildren<{ delay?: number }>) => (
  <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay }}>
    {children}
  </motion.div>
);

// --- Page ---
export default function LionRoarsCampaignPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "", firstName: "", lastName: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const formStartRef = useRef<number>(Date.now());
  const [honey, setHoney] = useState("");

  // Handle subscribe/volunteer form submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement> | React.MouseEvent, type: "subscribe" | "volunteer") => {
    e.preventDefault();
    // basic spam checks
    if (honey.trim().length > 0) { setStatus("Spam detected."); return; }
    const elapsed = Date.now() - formStartRef.current;
    if (elapsed < 1500) { setStatus("Please try again."); return; }

    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("https://formsubmit.co/ajax/eve@eveharris.pro", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: type === "subscribe" ? "[SUBSCRIBE] Lion Roars – New Subscriber" : "[VOLUNTEER] Lion Roars – New Volunteer",
          message: type === "subscribe"
            ? `New subscriber for Lion Roars updates.\nName: ${formData.name}\nEmail: ${formData.email}`
            : `New volunteer for Lion Roars.\nName: ${formData.name}\nEmail: ${formData.email}`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("Thank you! We'll be in touch soon.");
        setFormData({ name: "", email: "", message: "", firstName: "", lastName: "" });
        setHoney("");
        formStartRef.current = Date.now();
      } else throw new Error("Submission failed");
    } catch {
      setStatus("Error sending message. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Handle contact form submission
  const handleContact = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // basic spam checks
    if (honey.trim().length > 0) { setStatus("Spam detected."); return; }
    const elapsed = Date.now() - formStartRef.current;
    if (elapsed < 1500) { setStatus("Please try again."); return; }

    setLoading(true);
    setStatus(null);
    const composedName = [formData.firstName, formData.lastName].filter(Boolean).join(" ") || formData.name || "(No name)";
    try {
      const res = await fetch("https://formsubmit.co/ajax/eve@eveharris.pro", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: composedName,
          email: formData.email,
          subject: "[CONTACT] Lion Roars – Website Message",
          message: formData.message || "(No message)",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("Message sent! We'll reply shortly.");
        setFormData({ name: "", email: "", message: "", firstName: "", lastName: "" });
        setHoney("");
        formStartRef.current = Date.now();
      } else throw new Error("Submission failed");
    } catch {
      setStatus("Error sending message. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* NAV */}
      <header className="sticky top-0 z-40 backdrop-blur border-b border-neutral-200 bg-white/70">
        <Container className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-yellow-400 via-amber-500 to-yellow-700 ring-2 ring-yellow-600/30 grid place-items-center shadow">
              <span className="text-white font-bold">🦁</span>
            </div>
            <div className="leading-tight">
              <p className="font-semibold tracking-tight">The Lion Roars Campaign</p>
              <p className="text-xs text-neutral-600">Turn pain into power</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#mission" className="hover:text-amber-700">Mission</a>
            <a href="#books" className="hover:text-amber-700">Books</a>
            <a href="#pillars" className="hover:text-amber-700">Pillars</a>
            <a href="#impact" className="hover:text-amber-700">Impact</a>
            <a href="#join" className="hover:text-amber-700">Join</a>
            <a href="#contact" className="hover:text-amber-700">Contact</a>
          </nav>
          <Button className="bg-amber-600 hover:bg-amber-700 text-white rounded-xl shadow">Donate</Button>
        </Container>
      </header>

      {/* HERO */}
      <Section id="hero" className="pt-8 pb-10 md:pt-16 md:pb-16 bg-gradient-to-b from-neutral-100 to-neutral-50">
        <Container>
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <FadeIn>
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
                Be the <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700">ROAR</span> that can’t be ignored.
              </h1>
              <p className="mt-4 text-neutral-700 text-lg">
                A justice-reform movement built on truth, books that expose the system, and organized action that restores families.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button className="bg-amber-600 hover:bg-amber-700 text-white rounded-xl">
                  Join the Movement <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline" className="rounded-xl border-amber-200 text-amber-700 hover:bg-amber-50">
                  Read Book One
                </Button>
              </div>
              <div className="mt-6 flex items-center gap-6 text-sm text-neutral-600">
                <div className="flex items-center gap-2"><Shield className="h-4 w-4" /> Evidence-informed</div>
                <div className="flex items-center gap-2"><Users className="h-4 w-4" /> Community-led</div>
                <div className="flex items-center gap-2"><Megaphone className="h-4 w-4" /> Action-focused</div>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="relative">
                <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-amber-100 to-yellow-50 blur-2xl" />
                <Card className="rounded-3xl shadow-xl border-amber-100">
                  <CardHeader>
                    <CardTitle className="text-xl">Why We ROAR</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 text-neutral-700">
                    <p>Every conviction isn’t just a case—it’s a family, a future, and a community. Our books and campaigns spotlight wrongful convictions and systemic failures, then channel outrage into organized, effective reform.</p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>Expose prosecutorial deception and biased processes</li>
                      <li>Equip families with clear next steps</li>
                      <li>Organize districts to push targeted change</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      {/* MISSION */}
      <Section id="mission">
        <Container>
          <FadeIn>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: <BookOpen className="h-6 w-6" />, title: "Tell the Truth", text: "A 7-book series—The Lion Roars Chronicles—documents how unchecked power twists justice and devastates families." },
                { icon: <Scale className="h-6 w-6" />, title: "Restore Balance", text: "Model policies and district-level playbooks to fix incentives, reform parole, and make prisons productive." },
                { icon: <HeartHandshake className="h-6 w-6" />, title: "Heal Families", text: "Practical guidance for loved ones: templates, letters, and pathways from despair to action." },
              ].map((item, i) => (
                <Card key={i} className="rounded-2xl border-amber-100">
                  <CardHeader className="flex flex-row items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-amber-100 grid place-items-center text-amber-700">{item.icon}</div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-neutral-700">{item.text}</CardContent>
                </Card>
              ))}
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* BOOKS */}
      <Section id="books" className="bg-white">
        <Container>
          <FadeIn>
            <div className="flex items-end justify-between gap-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">The Lion Roars Chronicles</h2>
                <p className="mt-2 text-neutral-700">Seven books. One mission: expose, equip, and reform.</p>
              </div>
              <Button className="bg-amber-600 hover:bg-amber-700 text-white rounded-xl">Shop Books</Button>
            </div>
            <div className="mt-8 grid md:grid-cols-3 gap-6">
              {[
                { tag: "Book 1", title: "Upon Deaf Ears a Lion Roars", text: "The story that launched a movement—families, facts, and a call to action." },
                { tag: "Book 2", title: "Prosecutorial Deception", text: "How chasing conviction rates shatters lives—and how to fight back." },
                { tag: "Book 3", title: "The Cage of Innocence", text: "When the system punishes truth-tellers and protects mistakes." },
              ].map((b, i) => (
                <Card key={i} className="rounded-2xl border-amber-100">
                  <CardHeader>
                    <div className="text-xs uppercase tracking-wider text-amber-700">{b.tag}</div>
                    <CardTitle className="text-xl">{b.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-neutral-700">{b.text}</CardContent>
                </Card>
              ))}
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* PILLARS */}
      <Section id="pillars" className="bg-gradient-to-b from-white to-amber-50">
        <Container>
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Four Pillars of Change</h2>
            <p className="mt-2 text-neutral-700">What we organize communities to achieve.</p>
            <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Educate Youth", text: "Law-and-rights literacy in schools to keep kids out of the system.", icon: <Share2 className="h-5 w-5" /> },
                { title: "Fair Courts", text: "Fix incentives and procedures that bias outcomes.", icon: <Scale className="h-5 w-5" /> },
                { title: "Productive Prisons", text: "Training, treatment, and dignity that reduce harm.", icon: <Users className="h-5 w-5" /> },
                { title: "Earned Restoration", text: "Clear pathways to parole and real reentry.", icon: <Shield className="h-5 w-5" /> },
              ].map((p, i) => (
                <Card key={i} className="rounded-2xl border-amber-100">
                  <CardHeader className="flex flex-row items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-amber-100 grid place-items-center text-amber-700">{p.icon}</div>
                    <CardTitle className="text-lg">{p.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-neutral-700">{p.text}</CardContent>
                </Card>
              ))}
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* IMPACT */}
      <Section id="impact" className="bg-white">
        <Container>
          <FadeIn>
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">From outrage to organized impact</h2>
                <p className="mt-3 text-neutral-700">We build district-by-district teams, equip them with playbooks, and track wins that matter to families: commutations, parole pathways, transparency bills, and misconduct accountability.</p>
                <ul className="mt-4 grid sm:grid-cols-2 gap-3 text-sm text-neutral-700">
                  <li className="rounded-xl border border-amber-100 p-3">Templates & letters for families</li>
                  <li className="rounded-xl border border-amber-100 p-3">Legislative one-pagers that persuade</li>
                  <li className="rounded-xl border border-amber-100 p-3">Case triage & research checklists</li>
                  <li className="rounded-xl border border-amber-100 p-3">District targeting & whip lists</li>
                </ul>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-amber-100 to-yellow-50 blur-2xl" />
                <Card className="rounded-3xl shadow-xl border-amber-100">
                  <CardHeader>
                    <CardTitle className="text-xl">Sample Wins (Targets)</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-neutral-700">
                    <div className="flex items-start gap-3"><FileText className="h-5 w-5 text-amber-700 mt-0.5" /><p><strong>Parole transparency memo</strong> introduced in 3 districts</p></div>
                    <div className="flex items-start gap-3"><HeartHandshake className="h-5 w-5 text-amber-700 mt-0.5" /><p><strong>20+ families</strong> onboarded with tailored next steps</p></div>
                    <div className="flex items-start gap-3"><Megaphone className="h-5 w-5 text-amber-700 mt-0.5" /><p><strong>Coalition letters</strong> delivered to justice committees</p></div>
                    <div className="flex items-start gap-3"><Scale className="h-5 w-5 text-amber-700 mt-0.5" /><p><strong>Policy pilots</strong> for earned restoration & productive prisons</p></div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* JOIN */}
      <Section id="join" className="bg-gradient-to-b from-amber-50 to-white">
        <Container>
          <FadeIn>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Join the Pride</h2>
                <p className="mt-2 text-neutral-700">Get district updates, action alerts, and early chapters from upcoming books.</p>
                <form
                  onSubmit={(e) => handleSubmit(e, "subscribe")}
                  className="mt-6 grid sm:grid-cols-2 gap-3"
                >
                  {/* Honeypot field (hidden) */}
                  <input type="text" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden name="company" value={honey} onChange={(e) => setHoney(e.target.value)} />
                  <Input
                    placeholder="Full name"
                    className="rounded-xl"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  <Input
                    placeholder="Email address"
                    type="email"
                    className="rounded-xl"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                  <div className="sm:col-span-2 flex gap-3">
                    <Button
                      type="submit"
                      disabled={loading}
                      className="bg-amber-600 hover:bg-amber-700 text-white rounded-xl"
                    >
                      {loading ? "Sending..." : "Subscribe"}
                    </Button>
                    <Button
                      type="button"
                      onClick={(e) => handleSubmit(e as any, "volunteer")}
                      disabled={loading}
                      variant="outline"
                      className="rounded-xl border-amber-200 text-amber-700 hover:bg-amber-50"
                    >
                      {loading ? "Sending..." : "Volunteer"}
                    </Button>
                  </div>
                  {status && <p className="sm:col-span-2 text-sm text-green-700 mt-2">{status}</p>}
                </form>
              </div>
              <div>
                <Card className="rounded-2xl border-amber-100">
                  <CardHeader>
                    <CardTitle className="text-lg">Support the mission</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-neutral-700">
                    <p>Your gift funds family resources, district organizing, and research that exposes injustice.</p>
                    <div className="flex flex-wrap gap-2">
                      {["$10", "$25", "$50", "$100"].map((amt) => (
                        <button key={amt} className="px-3 py-1.5 rounded-xl border border-amber-200 text-amber-700 hover:bg-amber-50 text-sm">{amt}</button>
                      ))}
                    </div>
                    <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white rounded-xl">Donate Now</Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* CONTACT */}
      <Section id="contact" className="bg-white">
        <Container>
          <FadeIn>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Contact</h2>
                <p className="mt-2 text-neutral-700">Media, partnerships, speaking, or legal-education workshops—let’s talk.</p>
                <ul className="mt-6 space-y-3 text-neutral-700">
                  <li className="flex items-center gap-3"><Mail className="h-5 w-5 text-amber-700" /> eve@eveharris.pro</li>
                  <li className="flex items-center gap-3"><Phone className="h-5 w-5 text-amber-700" /> 202-428-5087</li>
                  <li className="flex items-center gap-3"><MapPin className="h-5 w-5 text-amber-700" /> Georgia • Washington, DC</li>
                </ul>
              </div>
              <form onSubmit={handleContact} className="space-y-3">
                {/* Honeypot field (hidden) */}
                <input type="text" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden name="company" value={honey} onChange={(e) => setHoney(e.target.value)} />
                <div className="grid md:grid-cols-2 gap-3">
                  <Input placeholder="First name" className="rounded-xl" value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} />
                  <Input placeholder="Last name" className="rounded-xl" value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} />
                </div>
                <Input type="email" placeholder="Email" className="rounded-xl" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                <Textarea placeholder="How can we help?" className="rounded-xl min-h-[140px]" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
                <Button type="submit" disabled={loading} className="bg-amber-600 hover:bg-amber-700 text-white rounded-xl">{loading ? "Sending..." : "Send"}</Button>
                {status && <p className="text-sm text-green-700">{status}</p>}
              </form>
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* FOOTER */}
      <footer className="border-t border-neutral-200 bg-white">
        <Container className="py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-neutral-600">
          <p>© {new Date().getFullYear()} The Lion Roars Campaign. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-amber-700">Privacy</a>
            <a href="#" className="hover:text-amber-700">Terms</a>
            <a href="#" className="hover:text-amber-700">Contact</a>
          </div>
        </Container>
      </footer>
    </div>
  );
}
