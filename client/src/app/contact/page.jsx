"use client";

import { useState } from "react";
import { Mail, MapPin, Clock, Check } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Sizing & Fit Advice");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Client Concierge" }]} />

      <div className="mt-4 border-b border-hairline pb-8">
        <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-medium">
          ZAYRA Concierge
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-obsidian">
          Private Styling & Inquiries
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-stone">
          Connect with our atelier team for bespoke sizing advice, private appointments, or order
          assistance.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-hairline bg-paper p-6">
            <Mail className="h-5 w-5 text-terracotta" />
            <h2 className="mt-3 font-serif text-2xl text-obsidian">Atelier Desk</h2>
            <p className="mt-1 text-sm text-stone">atelier@zayra.studio</p>
          </div>
          <div className="rounded-2xl border border-hairline bg-paper p-6">
            <MapPin className="h-5 w-5 text-terracotta" />
            <h2 className="mt-3 font-serif text-2xl text-obsidian">Flagship Studios</h2>
            <p className="mt-1 text-sm text-stone">48 Mercer Street, New York · Via Solferino, Milan</p>
          </div>
          <div className="rounded-2xl border border-hairline bg-paper p-6">
            <Clock className="h-5 w-5 text-terracotta" />
            <h2 className="mt-3 font-serif text-2xl text-obsidian">Concierge Hours</h2>
            <p className="mt-1 text-sm text-stone">Monday – Friday, 9:00 AM – 6:00 PM EST</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-hairline bg-paper p-8">
            {sent ? (
              <div className="py-10 text-center">
                <Check className="mx-auto h-10 w-10 text-moss" />
                <h2 className="mt-4 font-serif text-3xl text-obsidian">Message Received</h2>
                <p className="mt-2 text-sm text-stone">
                  A ZAYRA stylist will reply to your inquiry within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 rounded-full bg-obsidian px-6 py-3 text-xs uppercase tracking-[0.18em] text-alabaster"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-serif text-2xl text-obsidian">Send a Message</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-stone mb-1.5">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-hairline bg-alabaster px-4 py-3 text-sm focus:border-obsidian focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-stone mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-hairline bg-alabaster px-4 py-3 text-sm focus:border-obsidian focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-stone mb-1.5">
                    Inquiry Topic
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-xl border border-hairline bg-alabaster px-4 py-3 text-sm focus:border-obsidian focus:outline-none"
                  >
                    <option>Sizing & Fit Advice</option>
                    <option>Order Status & Delivery</option>
                    <option>Private Atelier Appointment</option>
                    <option>Press & Partnerships</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-stone mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How may we assist you?"
                    className="w-full rounded-xl border border-hairline bg-alabaster px-4 py-3 text-sm focus:border-obsidian focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-obsidian px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-alabaster hover:bg-terracotta transition-colors"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
