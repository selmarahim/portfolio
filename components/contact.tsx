import { siteConfig, socialLinks } from "@/lib/site-config";
import ContactForm from "@/components/contact-form";
import { Reveal } from "@/components/motion/reveal";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-b border-border/60 bg-surface/40">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2">
        <Reveal>
          <h2 className="text-sm font-mono uppercase tracking-wider text-accent-2">
            Get in touch
          </h2>
          <p className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Have a project in mind? Let&apos;s talk.
          </p>
          <p className="mt-4 max-w-md text-sm leading-6 text-muted">
            Tell me what you&apos;re building and I&apos;ll reply with next
            steps, a rough timeline, and a fixed quote where possible.
          </p>

          <div className="mt-8 space-y-3 text-sm">
            <a
              href={`mailto:${siteConfig.email}`}
              className="block font-mono text-foreground hover:text-accent"
            >
              {siteConfig.email}
            </a>
            <p className="text-muted">{siteConfig.location}</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-border px-4 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="rounded-2xl border border-border bg-surface p-6">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
