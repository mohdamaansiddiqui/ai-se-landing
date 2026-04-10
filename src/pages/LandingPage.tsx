import { motion } from "framer-motion";
import { Button } from "../components/ui/button";

export default function LandingPage() {
  const features = [
    "Respond instantly and never miss a lead again",
    "Natural, human-like voice conversations in multiple languages",
    "Built to scale — handle thousands of calls simultaneously",
    "Real-time summaries, transcripts, and actionable insights",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white relative overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(120,119,198,0.15),transparent)]"></div>

      {/* HERO */}
      <section className="px-6 py-28 text-center max-w-6xl mx-auto relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold leading-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
        >
          Ai.SE — AI Calling That Feels Human
        </motion.h1>

        <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
          Automate conversations, qualify leads instantly, and scale your outreach without scaling your team.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          {/* <Button className="rounded-2xl px-6 py-3 text-lg bg-white text-black hover:bg-gray-200">
            Get Demo
          </Button> */}
          <a
            href="mailto:amaansiddiqui.dev@gmail.com?subject=Book%20a%20Demo%20for%20Ai.SE&body=Hi%20Amaan,%0A%0AI%20would%20like%20to%20book%20a%20demo%20for%20Ai.SE.%20Please%20share%20available%20time%20slots.%0A%0ACompany%20Name:%0AContact%20Number:%0AUse%20Case:%0A%0AThanks"
          >
            <Button className="mt-8 bg-white text-black rounded-2xl px-8 py-4 text-lg hover:bg-gray-200">
              Book a Demo
            </Button>
          </a>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="px-6 py-20 max-w-5xl mx-auto text-center relative z-10">
        <p className="text-xl text-gray-300 italic">
          “Ai.SE makes lead follow-ups effortless — it feels like having a full sales team running on autopilot.”
        </p>
        <p className="mt-4 text-gray-400">Amaan Siddique</p>
        <p className="text-sm text-gray-500">CTO & Co-Founder</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-14">
          {[
            ["5x", "Faster lead response time"],
            ["85%", "Less manual follow-ups"],
            ["68%", "Reduced tracking effort"],
          ].map(([num, text], i) => (
            <div key={i} className="group">
              <h3 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                {num}
              </h3>
              <p className="text-gray-400 mt-2 group-hover:text-gray-200 transition">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* VALUE SECTION */}
      <section className="px-6 py-24 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold max-w-3xl mx-auto">
          Let Ai.SE Start Conversations Before You Even Think About It
        </h2>
        <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
          From the first interaction to final follow-up, Ai.SE handles both inbound and outbound calls — engaging leads, summarizing conversations, and updating your system in real time.
        </p>
      </section>

      {/* FEATURES (UPGRADED) */}
      <section className="px-6 py-20 max-w-6xl mx-auto grid md:grid-cols-2 gap-8 relative z-10">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="group relative p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden"
          >
            {/* Glow */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-xl"></div>

            {/* Border glow */}
            <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-purple-400/50 transition"></div>

            <p className="relative text-lg text-gray-300 group-hover:text-white transition">
              {feature}
            </p>
          </motion.div>
        ))}
      </section>

      {/* HOW IT WORKS */}
      <section className="px-6 py-24 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-14">How Ai.SE Works</h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto text-center">
          {[
            "Upload or connect your leads",
            "AI initiates and manages conversations",
            "Get structured insights and qualified data",
          ].map((step, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg"
            >
              <div className="text-4xl font-bold text-blue-400">{i + 1}</div>
              <p className="mt-4 text-gray-400">{step}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-28 text-center relative z-10">
        <div className="max-w-3xl mx-auto p-12 rounded-3xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-white/10 backdrop-blur-xl">
          <h2 className="text-4xl font-bold">
            Start Scaling Conversations with Ai.SE
          </h2>
          <p className="mt-4 text-gray-300">
            Turn every missed opportunity into a converted lead.
          </p>
          <a
            href="mailto:amaansiddiqui.dev@gmail.com?subject=Book%20a%20Demo%20for%20Ai.SE&body=Hi%20Amaan,%0A%0AI%20would%20like%20to%20book%20a%20demo%20for%20Ai.SE.%20Please%20share%20available%20time%20slots.%0A%0ACompany%20Name:%0AContact%20Number:%0AUse%20Case:%0A%0AThanks"
          >
            <Button className="mt-8 bg-white text-black rounded-2xl px-8 py-4 text-lg hover:bg-gray-200">
              Book a Demo
            </Button>
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-8 text-gray-500 relative z-10">
        © 2026 Ai.SE — Intelligent Calling Systems
      </footer>
    </div>
  );
}