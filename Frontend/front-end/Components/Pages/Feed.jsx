import { useEffect, useMemo, useState } from "react";
import { useNavigate, NavLink,Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";

const API_URL = "https://roamandrelish-backend.onrender.com/api/v1";

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [expandedPostId, setExpandedPostId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  const [likingPosts, setLikingPosts] = useState({});
  const [commentTexts, setCommentTexts] = useState({});

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await axios.get(`${API_URL}/posts/others`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = res.data.posts || res.data;
        setPosts(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error fetching posts:", err);
        setError(
          err.response?.data?.message ||
            "Unable to load stories. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [token]);

  const filteredPosts = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return posts;

    return posts.filter((post) => {
      const searchableText = [
        post.title,
        post.content,
        post.user?.username,
        post.location?.city,
        post.location?.state,
        post.location?.country,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [posts, search]);


const submitComment = async (postId) => {
  const text = commentTexts[postId]?.trim();

  if (!text) return;

  const token = localStorage.getItem("token");

  try {
    const { data } = await axios.post(
      `https://roamandrelish-backend.onrender.com/api/v1/posts/${postId}/comments`,
      { text },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    // Add the new comment to the relevant post
    setPosts((previousPosts) =>
      previousPosts.map((post) =>
        post._id === postId
          ? {
              ...post,
              comments: [...(post.comments || []), data.comment],
            }
          : post
      )
    );

    // Clear this post's input
    setCommentTexts((previous) => ({
      ...previous,
      [postId]: "",
    }));
  } catch (error) {
    alert(
      error.response?.data?.message || "Failed to add comment."
    );
  }
};


const togglePostLike = async (postId) => {
  const token = localStorage.getItem("token");

  if (!token) {
    alert("Please log in to like posts.");
    return;
  }

  if (likingPosts[postId]) return;

  setLikingPosts((prev) => ({ ...prev, [postId]: true }));

  try {
    const { data } = await axios.put(
      `https://roamandrelish-backend.onrender.com/api/v1/posts/${postId}/like`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post._id === postId
          ? {
              ...post,
              likes: data.liked
                ? [...(post.likes || []), data.userId].filter(Boolean)
                : (post.likes || []).filter(
                    (id) =>
                      String(typeof id === "object" ? id._id : id) !==
                      String(data.userId)
                  ),
            }
          : post
      )
    );
  } catch (error) {
    alert(
      error.response?.data?.message || "Unable to like this post."
    );
  } finally {
    setLikingPosts((prev) => ({ ...prev, [postId]: false }));
  }
};



  return (
    <main className="min-h-screen bg-[#f5f7fb] text-slate-900">
      {/* FEED HERO */}
      <section className="relative overflow-hidden bg-slate-950 px-5 py-14 text-white sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-700/30 via-slate-950 to-slate-950" />

        <motion.div
          className="absolute -right-10 top-10 h-56 w-56 rounded-full bg-blue-500/20 blur-3xl"
          animate={{ x: [0, -25, 0], y: [0, 20, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
        />

        <motion.div
          className="absolute bottom-0 left-[15%] text-4xl opacity-40"
          animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          ✈️
        </motion.div>

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-300">
              ✨ The Explorer's Community
            </p>

            <h1 className="max-w-3xl text-4xl font-black leading-tight sm:text-6xl">
              Every place has a story.
              <span className="mt-2 block bg-gradient-to-r from-sky-300 to-purple-400 bg-clip-text text-transparent">
                What's yours?
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Explore real experiences, discover hidden destinations, and
              find inspiration for your next adventure.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <motion.button
                onClick={() => navigate("/create")}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="rounded-xl bg-blue-500 px-6 py-3 font-semibold shadow-lg shadow-blue-500/20 transition hover:bg-blue-400"
              >
                + Share Your Story
              </motion.button>

              <button
                onClick={() =>
                  document
                    .getElementById("stories")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="rounded-xl border border-white/20 bg-white/5 px-6 py-3 font-semibold transition hover:bg-white/10"
              >
                Discover Stories ↓
              </button>
            </div>
          </motion.div>

          <div className="mt-10 flex flex-wrap gap-3 text-sm text-slate-300">
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
              🌍 Travel
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
              🍜 Food
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
              📸 Experiences
            </span>
          </div>
        </div>
      </section>

      {/* SEARCH AND STORIES */}
      <section id="stories" className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                Community discoveries
              </p>

              <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
                Stories from explorers
              </h2>

              <p className="mt-2 text-slate-500">
                Real moments. Beautiful places. Unforgettable flavors.
              </p>
            </div>

            <div className="text-sm font-medium text-slate-500">
              {filteredPosts.length}{" "}
              {filteredPosts.length === 1 ? "story" : "stories"}
            </div>
          </div>

          {/* SEARCH */}
          <div className="mb-9 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <div className="flex items-center gap-3 px-2">
              <span className="text-xl" aria-hidden="true">
                🔎
              </span>

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search destinations, food, stories or explorers..."
                aria-label="Search stories"
                className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-slate-400 sm:text-base"
              />

              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* LOADING */}
          {loading && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="animate-pulse overflow-hidden rounded-2xl bg-white shadow-sm"
                >
                  <div className="h-64 bg-slate-200" />
                  <div className="space-y-3 p-5">
                    <div className="h-4 w-1/3 rounded bg-slate-200" />
                    <div className="h-6 w-3/4 rounded bg-slate-200" />
                    <div className="h-4 rounded bg-slate-200" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ERROR */}
          {!loading && error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
              <p className="text-lg font-semibold text-red-700">
                Something went wrong
              </p>
              <p className="mt-2 text-sm text-red-600">{error}</p>

              <button
                onClick={() => window.location.reload()}
                className="mt-5 rounded-xl bg-red-600 px-5 py-2.5 font-semibold text-white hover:bg-red-700"
              >
                Try Again
              </button>
            </div>
          )}

          {/* EMPTY STATE */}
          {!loading && !error && filteredPosts.length === 0 && (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
              <div className="text-5xl">
                {search ? "🔎" : "🌄"}
              </div>

              <h3 className="mt-5 text-2xl font-bold">
                {search ? "No matching stories" : "Your feed is waiting"}
              </h3>

              <p className="mx-auto mt-3 max-w-md leading-7 text-slate-500">
                {search
                  ? "Try another destination, username, or keyword."
                  : "There are no approved stories from other explorers yet. Be the first to inspire the community!"}
              </p>

              {search ? (
                <button
                  onClick={() => setSearch("")}
                  className="mt-6 rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-700"
                >
                  Clear Search
                </button>
              ) : (
                <button
                  onClick={() => navigate("/create")}
                  className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-500"
                >
                  Create a Story
                </button>
              )}
            </div>
          )}

          {/* STORY CARDS */}
          {!loading && !error && filteredPosts.length > 0 && (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post, index) => {
                const isExpanded = expandedPostId === post._id;
                const content = post.content || "";
                const hasLongContent = content.length > 130;

                return (
                  <motion.article
                    key={post._id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(index * 0.06, 0.3),
                    }}
                    whileHover={{ y: -7 }}
                    className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-slate-900/10"
                  >
                    {/* IMAGE */}
                    <div className="relative h-64 overflow-hidden bg-gradient-to-br from-sky-100 to-indigo-100">
                      {post.image ? (
                        <img
                          src={`https://roamandrelish-backend.onrender.com/uploads/${post.image}`}
                          alt={post.title || "Travel story"}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-6xl">
                          🌍
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />

                      {/* <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                        ✨ Community story
                      </span> */}

                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <p className="mb-1 text-sm text-white/80">
                          📍{" "}
                          {[
                            post.location?.city,
                            // post.location?.country,
                          ]
                            .filter(Boolean)
                            .join(", ") || "A place worth discovering"}
                        </p>

                        <h3 className="text-2xl font-bold leading-tight drop-shadow-md">
                          {post.title}
                        </h3>
                      </div>
                    </div>

                    {/* STORY CONTENT */}
                    <div className="p-5">
                      <div className="mb-4 flex items-center justify-between gap-3">
                        <NavLink
                          to={`/profile/${encodeURIComponent(
                            post.user?.username || ""
                          )}`}
                          onClick={(e) => {
                            if (!post.user?.username) e.preventDefault();
                          }}
                          className="flex min-w-0 items-center gap-2.5"
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 font-bold text-white">
                            {(post.user?.username || "?")
                              .charAt(0)
                              .toUpperCase()}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-slate-800 transition hover:text-blue-600">
                              @{post.user?.username || "Explorer"}
                            </p>

                            <p className="text-xs text-slate-400">
                              {post.createdAt
                                ? new Date(post.createdAt).toLocaleDateString(
                                    "en-IN",
                                    {
                                      day: "numeric",
                                      month: "short",
                                      year: "numeric",
                                    }
                                  )
                                : "Travel story"}
                            </p>
                          </div>
                        </NavLink>

                        <span className="shrink-0 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs text-slate-500">
                          📍 Explore
                        </span>

                      
{/* Like Button */}
<span className="mt-3 flex items-center gap-3 pt-2">
  <button
    type="button"
    onClick={() => togglePostLike(post._id)}
    disabled={Boolean(likingPosts[post._id])}
    aria-label="Like or unlike post"
    className="flex items-center gap-2 transition hover:scale-105 disabled:opacity-50"
  >
    <span className="text-2xl">
      {(() => {
        const currentUser = JSON.parse(
          localStorage.getItem("user") || "null"
        );

        const currentUserId = currentUser?._id || currentUser?.id;

        const liked = (post.likes || []).some((like) => {
          if(like == null) return false;
          const likeId = typeof like === "object" ? like._id : like;
          return (
            currentUser && likeId != null && String(likeId) === String(currentUserId)
          );
        });

        return liked ? "❤️" : "🤍";
      })()}
    </span>

    <span className="text-sm font-medium text-gray-600">
      {post.likes?.length || 0} likes
    </span>
  </button>
</span>

                      </div>

                      <p className="whitespace-pre-line break-words text-sm leading-7 text-slate-600">
                        {isExpanded
                          ? content
                          : content.slice(0, 130) +
                            (hasLongContent ? "..." : "")}
                      </p>

                      {hasLongContent && (
                        <button
                          onClick={() =>
                            setExpandedPostId(
                              isExpanded ? null : post._id
                            )
                          }
                          className="mt-2 text-sm font-semibold text-blue-600 transition hover:text-blue-800"
                        >
                          {isExpanded ? "Show less ↑" : "Read More →"}
                        </button>
                      )}

                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                        <div className="flex flex-wrap gap-2 text-xs text-slate-500">
                          {post.location?.state && (
                            <span className="rounded-full bg-slate-100 px-2.5 py-1">
                              {post.location.state}
                            </span>
                          )}

                          {post.location?.country && (
                            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-blue-700">
                              {post.location.country}
                            </span>
                          )}
                        </div>

                      </div>

                      
{/* Comments Section */}
<div className="mt-4 border-t border-gray-200 pt-4">
  <form
    onSubmit={(e) => {
      e.preventDefault();
      submitComment(post._id);
    }}
    className="flex gap-2"
  >
    <input
      type="text"
      value={commentTexts[post._id] || ""}
      onChange={(e) =>
        setCommentTexts((previous) => ({
          ...previous,
          [post._id]: e.target.value,
        }))
      }
      placeholder="Write a comment..."
      maxLength={1000}
      className="min-w-0 flex-1 rounded-full border border-gray-300 px-4 py-2 text-sm outline-none focus:border-emerald-500"
    />

    <button
      type="submit"
      disabled={!commentTexts[post._id]?.trim()}
      className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
    >
      Comment
    </button>
  </form>

  {/* Existing Comments */}
  <div className="mt-3 space-y-3">
    {(post.comments || []).map((comment, index) => (
      <div key={comment._id || index} className="text-sm">
        <span className="font-semibold text-gray-800">
          @{comment.user?.username || "User"}
        </span>
        <span className="ml-2 text-gray-600">
          {comment.text}
        </span>
      </div>
    ))}
  </div>
</div>

                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 px-5 py-14 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Every adventure deserves a story. ✈️
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-blue-100">
            Share your favorite place, your best meal, or a memory you'll
            never forget.
          </p>

          <motion.button
            onClick={() => navigate("/create")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="mt-7 rounded-xl bg-white px-7 py-3.5 font-bold text-blue-700 shadow-lg transition hover:bg-blue-50"
          >
            Create Your Post +
          </motion.button>
        </motion.div>
      </section>
    </main>
  );
};

export default Feed;
