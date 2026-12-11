
"use client";

import { useRef, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { useLanguage } from "@/i18n/useLanguage";
import { MapPin, ArrowUpRight, ArrowRight, CheckCircle2 } from "lucide-react";

export default function CommercialContact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const { t } = useLanguage();

  // Data shown in the confirmation window (kept after the fields are cleared)
  const [sent, setSent] = useState({ name: "", email: "" });
  // Native <dialog>: traps keyboard focus inside, closes with Esc,
  // and gives focus back to the "Enviar" button when it closes
  const dialogRef = useRef<HTMLDialogElement>(null);

  // "Fake" submit: nothing is sent or stored. It only shows the confirmation.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent({ name: name.trim(), email: email.trim() });
    setName("");
    setEmail("");
    dialogRef.current?.showModal();
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  // First name only, for a friendlier message ("Obrigado, Lívia.")
  const firstName = sent.name.split(" ")[0];

  return (
    <section
      // id: target of the "Cotar" buttons in the catalog (scrolls to the top of this block)
      id="mesa-comercial"
      className="w-full bg-[#FAF9F6] px-6 py-20 sm:px-8 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1260px]">
        {/* Cabeçalho */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-5xl text-center"
        >
          <span className="inline-flex rounded-full border border-[#087052]/15 bg-[#087052]/10 px-5 py-2 text-sm font-medium uppercase tracking-[0.16em] text-[#087052] md:text-base">
            {t.contact.label}
          </span>

          <h2 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-[#172033] md:text-5xl lg:text-[56px]">
            {t.contact.title}
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-[#657166] md:text-lg">
            {t.contact.description}
          </p>
        </motion.div>

        {/* Polos e mapa */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-14 grid max-w-5xl grid-cols-1 items-center gap-10 md:mt-16 lg:grid-cols-[1.35fr_0.85fr] lg:gap-14"
        >
          {/* Polos regionais */}
          <div className="flex flex-col gap-5">
            {t.contact.regions.map((region, index) => (
              <motion.div
                key={region.name}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="flex items-center gap-4"
              >
                {/* Pin circle: grows with the screen, in proportion to the region texts
                    (58px / 64px / 72px circle, 24px / 26px / 30px pin) */}
                <div className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-full bg-[#E7EEE9] sm:h-[64px] sm:w-[64px] md:h-[72px] md:w-[72px]">
                  <MapPin
                    strokeWidth={2.5}
                    aria-hidden="true"
                    className="h-6 w-6 text-[#F26B21] sm:h-[26px] sm:w-[26px] md:h-[30px] md:w-[30px]"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="mb-1.5 text-base font-bold text-[#26352D] md:text-lg">
                    {region.name}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#657166] md:text-base">
                    <strong className="font-semibold text-[#424D45]">
                      {t.contact.citiesLabel}
                    </strong>{" "}
                    {region.cities}
                  </p>

                  <p className="text-sm leading-relaxed text-[#657166] md:text-base">
                    <strong className="font-semibold text-[#424D45]">
                      {t.contact.productsLabel}
                    </strong>{" "}
                    {region.products}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mapa */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-xl border border-[#EAE7DE] bg-white shadow-sm"
          >
            <div className="relative h-[230px] w-full sm:h-[270px]">
              <iframe
                title={t.contact.mapTitle}
                src="https://maps.google.com/maps?q=Recife%2C%20Pernambuco&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              <a
                href="https://www.google.com/maps/search/?api=1&query=Recife%2C%20Pernambuco"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-[#2765A8] md:text-sm shadow-sm transition-colors hover:bg-[#F2F5F9]"
              >
                {t.contact.openMaps}
                <ArrowUpRight className="h-3.5 w-3.5 md:h-4 md:w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Formulário */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-14 max-w-5xl md:mt-16"
        >
          <div className="grid grid-cols-1 gap-5">
            <div>
              <label
                htmlFor="commercial-name"
                className="mb-2 block text-sm font-semibold text-[#35473B] md:text-base"
              >
                {t.contact.nameLabel}
              </label>

              <input
                id="commercial-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={t.contact.namePlaceholder}
                className="h-12 w-full rounded-lg border border-[#E7E4DC] bg-white px-4 text-base text-[#26352D] outline-none transition-all placeholder:text-[#A5AAA4] focus:border-[#1F5C3A] focus:ring-2 focus:ring-[#1F5C3A]/10"
              />
            </div>

            <div>
              <label
                htmlFor="commercial-email"
                className="mb-2 block text-sm font-semibold text-[#35473B] md:text-base"
              >
                {t.contact.emailLabel}
              </label>

              <input
                id="commercial-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={t.contact.emailPlaceholder}
                className="h-12 w-full rounded-lg border border-[#E7E4DC] bg-white px-4 text-base text-[#26352D] outline-none transition-all placeholder:text-[#A5AAA4] focus:border-[#1F5C3A] focus:ring-2 focus:ring-[#1F5C3A]/10"
              />
            </div>
          </div>

          <div className="mt-7 flex justify-center">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#F26B00] px-7 py-3 text-sm font-semibold text-white md:text-base transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#DB5E00] hover:shadow-md"
            >
              {t.contact.submit}
              <ArrowRight className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
            </button>
          </div>
        </motion.form>
      </div>

      {/* Confirmation window.
          aria-labelledby / aria-describedby: screen readers read the title and message when it opens.
          Clicking the dark area outside the box also closes it. */}
      <dialog
        ref={dialogRef}
        aria-labelledby="success-title"
        aria-describedby="success-message"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white p-0 text-center shadow-2xl backdrop:bg-[#10271C]/60 backdrop:backdrop-blur-[2px] open:animate-[dialog-in_0.25s_ease-out]"
      >
        <div className="px-6 py-8 sm:px-10 sm:py-10">
          <CheckCircle2 size={56} strokeWidth={2} className="mx-auto text-[#087052]" aria-hidden="true" />

          <h3 id="success-title" className="mt-4 text-2xl font-semibold text-[#172033]">
            {t.contact.successTitle}
          </h3>

          <p id="success-message" className="mt-3 text-base leading-relaxed text-[#657166]">
            {t.contact.successThanks}
            {firstName && `, ${firstName}`}. {t.contact.successMessage}{" "}
            <strong className="font-semibold text-[#26352D]">{sent.email}</strong>.
          </p>

          {/* autoFocus: keyboard focus goes straight to "Fechar" when the window opens */}
          <button
            type="button"
            autoFocus
            onClick={closeDialog}
            className="mt-7 inline-flex cursor-pointer items-center rounded-full bg-[#F26B00] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#DB5E00] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F26B00]/40 md:text-base"
          >
            {t.contact.successClose}
          </button>
        </div>
      </dialog>
    </section>
  );
}
