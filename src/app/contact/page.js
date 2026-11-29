"use client";
import { Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import { fadeLeft, fadeRight, fadeUp, stagger } from "@/lib/motion";

export default function Contact() {
  return (
    <div className="bg-paper text-ink">
      <PageHero
        index="06 / CONTACT"
        title="Contact"
        subtitle="Reach out to the team — we would love to hear from you."
        texture="tex-concrete"
      />

      <section className="py-20 tex-concrete">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="space-y-6"
          >
            <motion.div variants={fadeLeft} className="flex items-start gap-3">
              <Mail size={20} className="text-steel mt-1" />
              <div>
                <h3 className="font-heading font-semibold">Email</h3>
                <p className="text-ink/70 text-sm">team@catstate.example</p>
              </div>
            </motion.div>
            <motion.div variants={fadeUp} className="flex items-start gap-3">
              <MapPin size={20} className="text-steel mt-1" />
              <div>
                <h3 className="font-heading font-semibold">Location</h3>
                <p className="text-ink/70 text-sm">Izmir, Turkey — FRC Regionals</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            <input
              type="text"
              placeholder="Name"
              className="w-full border border-ice bg-paper px-4 py-3 text-sm transition-colors focus:outline-none focus:border-steel"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full border border-ice bg-paper px-4 py-3 text-sm transition-colors focus:outline-none focus:border-steel"
            />
            <textarea
              placeholder="Message"
              rows={5}
              className="w-full border border-ice bg-paper px-4 py-3 text-sm transition-colors focus:outline-none focus:border-steel"
            />
            <button
              type="button"
              className="bg-steel text-paper px-6 py-3 font-heading font-semibold text-sm border-2 border-ink shadow-[3px_3px_0_#161F30] transition-all hover:-translate-y-1 hover:bg-amber hover:text-ink hover:shadow-[5px_5px_0_#161F30]"
            >
              Send message
            </button>
          </motion.form>
        </div>
      </section>
    </div>
  );
}
