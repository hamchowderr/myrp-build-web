import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { JsonLd } from "@/components/json-ld";
import { faqPageSchema, type Faq as FaqItem } from "@/lib/structured-data";

/**
 * The buyer-objection FAQ. Answers are plain text and match the visible copy
 * exactly so the FAQPage schema is eligible for rich results (Google requires
 * the markup to mirror what the user sees). Verified against the product docs
 * (content/docs/faq.mdx) and the app's setup boundary.
 */
const faqs: FaqItem[] = [
  {
    q: "Do I need to know how to code?",
    a: "No. You describe what you want in plain English and myRP.build writes the resource and loads it on your server. There's nothing to write and nothing to learn.",
  },
  {
    q: "Which FiveM frameworks does it support?",
    a: "ox_overextended only — ox_core, ox_lib, ox_inventory, ox_target, and oxmysql. It does not target ESX, QBCore, or QBox, by design.",
  },
  {
    q: "Do I have to install ox_overextended myself?",
    a: "No. myRP.build installs the ox stack and sets up the database for you. You bring a FiveM server; the app handles the ox resources and the wiring.",
  },
  {
    q: "What do I need to run it?",
    a: "Just a FiveM server (FXServer). myRP.build is a Windows 10/11 (64-bit) desktop app that points at your server's resources folder — it sets up the ox stack and the database for you, so there's no database to bring or configure.",
  },
  {
    q: "Is there a free tier?",
    a: "Yes — 10 generations per month, free after you sign in. Paid plans add more monthly builds: Starter $15, Pro $25, and Studio $60.",
  },
  {
    q: "Is my server code sent to the AI?",
    a: "No. Your server files and generated code stay on your machine. Only your prompt and ox reference snippets are sent to the model.",
  },
  {
    q: "Does it run on macOS or Linux?",
    a: "Today myRP.build is a Windows 10/11 (64-bit) desktop app. Linux support is coming soon. For now, run it on a Windows machine that can reach your server's resources folder.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="border-b border-border/60 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-10 text-center reveal">
          <h2 className="font-display text-4xl sm:text-5xl">Questions, answered</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            What server owners ask before they build with myRP.build.
          </p>
        </div>
        <Accordion type="single" collapsible className="w-full reveal">
          {faqs.map((f) => (
            <AccordionItem key={f.q} value={f.q}>
              <AccordionTrigger className="text-base">{f.q}</AccordionTrigger>
              <AccordionContent className="text-[15px] leading-relaxed">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <JsonLd data={faqPageSchema(faqs)} />
    </section>
  );
}
