import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import EmojiPicker from "emoji-picker-react";
import { motion } from "framer-motion";

const CreatePost = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const imagePreview = image ? URL.createObjectURL(image) : null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      alert("Please log in before creating a post.");
      navigate("/login");
      return;
    }

    if (!title.trim() || !content.trim() || !city.trim() || !country.trim()) {
      alert("Please fill in the title, story, city, and country.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("content", content.trim());
    formData.append("city", city.trim());
    formData.append("state", state.trim());
    formData.append("country", country.trim());

    if (image) {
      formData.append("image", image);
    }

    try {
      setLoading(true);

      await axios.post(
        "https://roamandrelish-backend.onrender.com/api/v1/posts",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Your story has been submitted for approval! ✨");
      navigate("/myposts");
    } catch (err) {
      console.error("Create post error:", err);

      alert(
        err.response?.data?.message ||
          "Unable to create post. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-950 to-purple-950" />

        <motion.div
          className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"
          animate={{ x: [0, -25, 0], y: [0, 30, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
        />

        <motion.div
          className="absolute bottom-5 right-[20%] text-4xl"
          animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ✈️
        </motion.div>

        <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-300">
              Your journey, your story
            </p>

            <h1 className="max-w-3xl text-4xl font-black leading-tight sm:text-6xl">
              Every adventure
              <span className="block bg-gradient-to-r from-sky-300 to-purple-400 bg-clip-text text-transparent">
                deserves to be shared.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl leading-7 text-slate-300 sm:text-lg">
              Tell the world about a place you discovered, a meal you loved,
              or a memory you never want to forget.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FORM AND PREVIEW */}
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:py-14">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-white/10 bg-white/[0.05] p-5 shadow-2xl backdrop-blur-xl sm:p-8"
        >
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/20 text-2xl">
              ✍️
            </div>

            <div>
              <h2 className="text-2xl font-bold">Create your story</h2>
              <p className="mt-1 text-sm text-slate-400">
                The world is ready to explore with you.
              </p>
            </div>
          </div>

          {/* TITLE */}
          <label className="mb-2 block text-sm font-semibold text-slate-200">
            Story title *
          </label>

          <input
            type="text"
            placeholder="e.g. A magical weekend in Goa..."
            maxLength={100}
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mb-2 w-full rounded-xl border border-white/10 bg-slate-900/80 px-4 py-3 outline-none transition placeholder:text-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20"
          />

          <p className="mb-6 text-right text-xs text-slate-500">
            {title.length}/100
          </p>

          {/* STORY */}
          <div className="mb-2 flex items-center justify-between gap-3">
            <label className="text-sm font-semibold text-slate-200">
              Your experience *
            </label>

            <div className="relative">
              <button
                type="button"
                onClick={() => setShowEmoji((prev) => !prev)}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm transition hover:bg-white/10"
              >
                😊 Add emoji
              </button>

              {showEmoji && (
                <div className="absolute right-0 top-12 z-50">
                  <EmojiPicker
                    onEmojiClick={(emojiData) => {
                      setContent((prev) => prev + emojiData.emoji);
                      setShowEmoji(false);
                    }}
                    theme="dark"
                    height={350}
                    width={300}
                  />
                </div>
              )}
            </div>
          </div>

          <textarea
            placeholder="What made this experience special? Share your favorite moments..."
            required
            rows={6}
            maxLength={3000}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full resize-y rounded-xl border border-white/10 bg-slate-900/80 px-4 py-3 leading-7 outline-none transition placeholder:text-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20"
          />

          <p className="mb-7 mt-2 text-right text-xs text-slate-500">
            {content.length}/3000 characters
          </p>

          {/* LOCATION */}
          <div className="mb-4">
            <h3 className="mb-1 text-lg font-bold">📍 Where did it happen?</h3>
            <p className="text-sm text-slate-400">
              Help fellow explorers find this destination.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-slate-300">
                City *
              </label>
              <input
                type="text"
                placeholder="e.g. Panaji"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-900/80 px-4 py-3 outline-none transition focus:border-blue-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                State
              </label>
              <input
                type="text"
                placeholder="e.g. Goa"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-900/80 px-4 py-3 outline-none transition focus:border-blue-400"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm text-slate-300">
                Country *
              </label>
              <input
                type="text"
                placeholder="e.g. India"
                required
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-900/80 px-4 py-3 outline-none transition focus:border-blue-400"
              />
            </div>
          </div>

          {/* IMAGE UPLOAD */}
          <div className="mb-3 mt-8">
            <h3 className="text-lg font-bold">📸 Add a photo</h3>
            <p className="mt-1 text-sm text-slate-400">
              A picture can bring your story to life.
            </p>
          </div>

          <label
            htmlFor="post-image"
            className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/20 bg-white/[0.03] px-5 py-8 text-center transition hover:border-blue-400 hover:bg-blue-500/5"
          >
            <motion.span
              className="text-4xl"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              🖼️
            </motion.span>

            <span className="mt-3 font-semibold text-slate-200">
              {image ? image.name : "Click to upload your travel photo"}
            </span>

            <span className="mt-2 text-xs text-slate-500">
              Choose an image from your device
            </span>
          </label>

          <input
            type="file"
            id="post-image"
            accept="image/*"
            className="hidden"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
          />

          {image && (
            <button
              type="button"
              onClick={() => setImage(null)}
              className="mt-3 text-sm font-medium text-red-300 hover:text-red-200"
            >
              Remove selected image ×
            </button>
          )}

          {/* SUBMIT */}
          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="mb-4 text-sm leading-6 text-slate-400">
              Your post will be submitted for approval before it appears in
              the public feed.
            </p>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={loading ? {} : { scale: 1.02, y: -2 }}
              whileTap={loading ? {} : { scale: 0.98 }}
              className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:from-blue-500 hover:to-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Submitting your story..." : "Share Your Story ✨"}
            </motion.button>
          </div>
        </motion.form>

        {/* LIVE PREVIEW */}
        <motion.aside
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="h-fit lg:sticky lg:top-6"
        >
          <div className="mb-4">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-400">
              Live preview
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              Your story, at a glance
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Your preview updates as you write.
            </p>
          </div>

          <motion.div
            layout
            className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] shadow-2xl"
          >
            <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-blue-900 via-indigo-950 to-purple-950">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Selected post preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="px-5 text-center">
                  <motion.span
                    className="block text-6xl"
                    animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                    }}
                  >
                    🌍
                  </motion.span>
                  <p className="mt-4 text-sm text-slate-300">
                    Your travel photo will appear here
                  </p>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-sm text-white/80">
                  📍 {[city, country].filter(Boolean).join(", ") ||
                    "Your destination"}
                </p>

                <h3 className="mt-2 break-words text-2xl font-bold">
                  {title || "Your amazing story title"}
                </h3>
              </div>
            </div>

            <div className="p-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-xl">
                  👤
                </div>
                <div>
                  <p className="font-semibold">Your explorer profile</p>
                  <p className="text-xs text-slate-400">Preview mode</p>
                </div>
              </div>

              <p className="whitespace-pre-line break-words text-sm leading-7 text-slate-300">
                {content || "Your story will appear here as you write..."}
              </p>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                {city && (
                  <span className="rounded-full bg-blue-500/10 px-3 py-1.5 text-xs text-blue-300">
                    📍 {city}
                  </span>
                )}

                {state && (
                  <span className="rounded-full bg-white/5 px-3 py-1.5 text-xs text-slate-300">
                    {state}
                  </span>
                )}

                {country && (
                  <span className="rounded-full bg-white/5 px-3 py-1.5 text-xs text-slate-300">
                    🌎 {country}
                  </span>
                )}
              </div>
            </div>
          </motion.div>

          <div className="mt-5 rounded-2xl border border-blue-400/20 bg-blue-500/5 p-5">
            <h3 className="font-bold">💡 A little inspiration</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Describe what you saw, what you tasted, and what made the
              experience memorable. Your personal details make your story
              unique.
            </p>
          </div>
        </motion.aside>
      </section>
    </main>
  );
};

export default CreatePost;