import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const destinations = [
  {
    name: "Mountain Escapes",
    location: "Manali, Himachal Pradesh",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
    icon: "🏔️",
  },
  {
    name: "Tropical Paradise",
    location: "Goa, India",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80",
    icon: "🏝️",
  },
  {
    name: "Food Adventures",
    location: "Discover local flavors",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
    icon: "🍜",
  },
];

const features = [
  {
    title: "Explore Places",
    description: "Find beautiful destinations and hidden gems.",
    icon: "🌍",
    color: "from-blue-500 to-cyan-400",
    action: "/feed",
  },
  {
    title: "Taste Cultures",
    description: "Discover food experiences worth sharing.",
    icon: "🍜",
    color: "from-orange-500 to-amber-400",
    action: "/feed",
  },
  {
    title: "Share Your Story",
    description: "Turn your memories into inspiring posts.",
    icon: "📸",
    color: "from-purple-500 to-pink-400",
    action: "/create",
  },
];

const floatTransition = {
  duration: 4,
  repeat: Infinity,
  ease: "easeInOut",
};

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <main className="overflow-hidden bg-slate-950 text-white">
      {/* HERO */}
      <section className="relative flex min-h-[88vh] items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=90"
            alt="Majestic mountains"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/20" />
        </div>

        {/* Floating decorations */}
        <motion.div
          className="absolute right-[12%] top-28 hidden text-5xl md:block"
          animate={{ y: [0, -20, 0], rotate: [0, 8, 0] }}
          transition={floatTransition}
        >
          ✈️
        </motion.div>

        <motion.div
          className="absolute right-[8%] top-[48%] hidden text-4xl md:block"
          animate={{ y: [0, 18, 0], rotate: [0, -12, 0] }}
          transition={{ ...floatTransition, duration: 5 }}
        >
          📍
        </motion.div>

        <motion.div
          className="absolute bottom-24 right-[30%] hidden text-3xl md:block"
          animate={{ y: [0, -14, 0], scale: [1, 1.12, 1] }}
          transition={{ ...floatTransition, duration: 3 }}
        >
          ✨
        </motion.div>

        <motion.div
          className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <motion.span
            className="mb-6 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-blue-200 backdrop-blur-md"
            animate={{ borderColor: ["#ffffff33", "#60a5fa99", "#ffffff33"] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            ✨ YOUR NEXT ADVENTURE STARTS HERE
          </motion.span>

          <h1 className="max-w-3xl text-5xl font-black leading-tight sm:text-6xl lg:text-8xl">
            Explore Places.
            <br />
            <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Taste Cultures.
            </span>
            <br />
            Share Your Journey.
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-gray-300 sm:text-xl">
            Discover breathtaking destinations, find unforgettable food
            experiences, and share the little moments that make every journey
            special.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <motion.button
              onClick={() => navigate("/feed")}
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.96 }}
              className="rounded-xl bg-blue-500 px-7 py-3.5 font-semibold shadow-lg shadow-blue-500/30 transition hover:bg-blue-400"
            >
              Explore Feed →
            </motion.button>

            <motion.button
              onClick={() => navigate("/create")}
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.96 }}
              className="rounded-xl border border-white/40 bg-white/10 px-7 py-3.5 font-semibold backdrop-blur-md transition hover:bg-white/20"
            >
              Share Your Story ✍️
            </motion.button>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 text-sm text-gray-300">
            <span>🌍 Discover</span>
            <span>🍜 Experience</span>
            <span>📸 Remember</span>
            <span>💙 Connect</span>
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-gray-300"
          animate={{ y: [0, 8, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ↓ SCROLL TO EXPLORE
        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="relative bg-slate-950 px-6 py-24">
        <motion.div
          className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2"
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative">
            <motion.div
              className="absolute -left-4 -top-5 h-28 w-28 rounded-full bg-blue-500/30 blur-3xl"
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            <motion.img
              src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1000&q=85"
              alt="Beautiful lake and mountain destination"
              className="relative h-[380px] w-full rounded-3xl object-cover shadow-2xl"
              whileHover={{ scale: 1.02, rotate: -1 }}
              transition={{ duration: 0.4 }}
            />

            <motion.div
              className="absolute -bottom-5 right-4 rounded-2xl border border-white/20 bg-slate-900/90 p-4 shadow-xl backdrop-blur-xl sm:right-8"
              animate={{ y: [0, -8, 0] }}
              transition={floatTransition}
            >
              <p className="text-sm text-gray-400">Your next memory</p>
              <p className="mt-1 font-bold">Starts with a journey ✨</p>
            </motion.div>
          </div>

          <div>
            <p className="font-bold uppercase tracking-[0.25em] text-blue-400">
              About Roam & Relish
            </p>

            <h2 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
              More than just
              <span className="block text-blue-400">travel and food.</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-400">
              Roam & Relish is your space to explore amazing places, celebrate
              local flavors, and connect with people who love discovering the
              world. Share your experiences, uncover hidden gems, and inspire
              someone's next adventure.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                ["🌎", "Discover", "New destinations"],
                ["🍽️", "Experience", "Local flavors"],
                ["📷", "Share", "Your memories"],
                ["🤝", "Connect", "With explorers"],
              ].map(([icon, title, subtitle]) => (
                <motion.div
                  key={title}
                  whileHover={{ x: 5 }}
                  className="rounded-xl border border-white/10 bg-white/5 p-4"
                >
                  <span className="text-2xl">{icon}</span>
                  <h3 className="mt-2 font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-gray-400">{subtitle}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* DESTINATIONS */}
      <section className="bg-slate-900 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <motion.div
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-bold uppercase tracking-[0.25em] text-blue-400">
              Get inspired
            </p>
            <h2 className="mt-3 text-4xl font-extrabold sm:text-5xl">
              Find Your Next Escape
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-400">
              From peaceful mountain mornings to delicious food discoveries,
              your next favorite experience is waiting.
            </p>
          </motion.div>

          <div className="grid gap-7 md:grid-cols-3">
            {destinations.map((item, index) => (
              <motion.article
                key={item.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                whileHover={{ y: -10 }}
                onClick={() => navigate("/feed")}
                className="group relative h-[380px] cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-slate-800 shadow-xl"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <motion.span
                  className="absolute right-5 top-5 text-3xl"
                  animate={{ y: [0, -7, 0] }}
                  transition={{
                    duration: 3,
                    delay: index * 0.3,
                    repeat: Infinity,
                  }}
                >
                  {item.icon}
                </motion.span>

                <div className="absolute bottom-0 p-6">
                  <p className="text-sm text-blue-300">{item.location}</p>
                  <h3 className="mt-2 text-2xl font-bold">{item.name}</h3>
                  {/* <p className="mt-3 font-medium text-white/80 transition group-hover:text-blue-300">
                    Explore stories →
                  </p> */}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="relative overflow-hidden bg-slate-950 px-6 py-24">
        <motion.div
          className="absolute -right-24 top-20 h-72 w-72 rounded-full bg-purple-600/10 blur-3xl"
          animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-[0.25em] text-blue-400">
              Your world, your stories
            </p>
            <h2 className="mt-3 text-4xl font-extrabold sm:text-5xl">
              What You Can Do
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 shadow-lg transition hover:border-blue-400/50"
              >
                <motion.div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} text-3xl shadow-lg`}
                  animate={{ y: [0, -5, 0], rotate: [0, 3, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.4,
                  }}
                >
                  {feature.icon}
                </motion.div>

                <h3 className="text-2xl font-bold">{feature.title}</h3>
                <p className="mt-3 leading-7 text-gray-400">
                  {feature.description}
                </p>

                {/* <button
                  onClick={() => navigate(feature.action)}
                  className="mt-6 font-semibold text-blue-400 transition hover:text-blue-300"
                >
                  Get started <span aria-hidden="true">→</span>
                </button> */}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden px-6 py-24 text-center">
        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85"
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-slate-950/80" />

        <motion.div
          className="relative mx-auto max-w-3xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <motion.span
            className="inline-block text-5xl"
            animate={{ rotate: [0, -10, 10, 0], y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            🧭
          </motion.span>

          <h2 className="mt-5 text-4xl font-black sm:text-6xl">
            The World Is Waiting.
            <span className="mt-2 block text-blue-400">
              Let's Roam Together.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-300">
            Your next adventure could inspire someone else. Explore the feed,
            share your experiences, and become part of our community.
          </p>

          <motion.button
            onClick={() => navigate("/feed")}
            whileHover={{ scale: 1.07, boxShadow: "0px 0px 35px #3b82f680" }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 rounded-xl bg-blue-500 px-9 py-4 font-bold shadow-lg shadow-blue-500/20 transition hover:bg-blue-400"
          >
            Start Exploring ✈️
          </motion.button>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-black px-6 py-7 text-center text-sm text-gray-400">
        <p>
          © {new Date().getFullYear()} Roam & Relish. Made for curious souls
          and hungry hearts 💙
        </p>
      </footer>
    </main>
  );
};

export default HomePage;

// import { useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";
// import bg from "../../src/assets/logo.png";

// const Home = () => {
//   const navigate = useNavigate();

//   return (
//     <div className="min-h-screen bg-black text-white">

//       {/* HERO SECTION */}
//       <div className="relative h-screen flex flex-col justify-center items-center text-center px-4">

//         <motion.div className="absolute inset-0 bg-black/70" initial={{ opacity:0.9 }} animate={{ opacity:0.7 }} transition={{duration: 2}}/>
//         {/* Content */}
//         <motion.div className="relative z-10 flex flex-col items-center initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}">
//         {/* Background */}
//         <img
//           src={bg}
//           alt="bg"
//           className="w-84 md:w-[800px]" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1, y: [0, -10, 0] }} transition={{duration:1, y: { repeat: Infinity, duration:4, ease: "easeInOut"},}}
//         />
         
//           <motion.p className="text-lg md:text-xl text-gray-300 mb-3 max-w-xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
//             Discover places. Taste cultures. Share your journey.
//           </motion.p>

//           <div className="flex gap-4 justify-center">
//             <motion.button
//               onClick={() => navigate("/feed")}
//               className="bg-blue-500 px-6 py-2 rounded-lg hover:bg-blue-600 transition" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
//             >
//               Explore Feed
//             </motion.button>

//             {/* <button
//               onClick={() => navigate("/create")}
//               className="bg-white text-black px-6 py-2 rounded-lg hover:bg-gray-200 transition"
//             >
//               Create Post
//             </button> */}
//           </div>
//         </motion.div>
//     </div>

//       {/* ABOUT SECTION */}
//       <motion.div className="py-16 px-6 text-center bg-gray-900" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
//         <h2 className="text-3xl font-bold mb-4">About Us</h2>
//         <p className="max-w-2xl mx-auto text-gray-300">
//           Roam & Relish is your personal space to explore amazing travel
//           destinations and delicious food experiences. Share your journey,
//           discover hidden gems, and connect with explorers like you.
//         </p>
//       </motion.div>

//       {/* FEATURES */}
//       <motion.div className="py-16 px-6 bg-black text-center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
//         <h2 className="text-3xl font-bold mb-10">What You Can Do</h2>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">

//           <motion.div className="bg-gray-800 p-6 rounded-xl shadow" whileHover={{ y: -10, scale: 1.05 }}
//             transition={{ type: "spring", stiffness: 200 }}>
//             <h3 className="text-xl font-semibold mb-2">🌍 Travel</h3>
//             <p className="text-gray-300">
//               Explore destinations across India and beyond.
//             </p>
//           </motion.div>

//           <motion.div className="bg-gray-800 p-6 rounded-xl shadow" whileHover={{ y: -10, scale: 1.05 }}
//             transition={{ type: "spring", stiffness: 200 }}>
//             <h3 className="text-xl font-semibold mb-2">🍜 Food</h3>
//             <p className="text-gray-300">
//               Share and discover amazing food experiences.
//             </p>
//           </motion.div>

//           <motion.div className="bg-gray-800 p-6 rounded-xl shadow" whileHover={{ y: -10, scale: 1.05 }}
//             transition={{ type: "spring", stiffness: 200 }}>
//             <h3 className="text-xl font-semibold mb-2">📸 Posts</h3>
//             <p className="text-gray-300">
//               Upload photos and stories from your journey.
//             </p>
//           </motion.div>

//         </div>
//       </motion.div>
//     </div>
//   );
// };

// export default Home;