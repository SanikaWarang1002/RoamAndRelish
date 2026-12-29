import { useEffect, useState } from "react";
import axios from "axios";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { FiEdit2, FiTrash2, FiMapPin, FiCalendar } from "react-icons/fi";

const API_URL = "https://roamandrelish-backend.onrender.com";

const MyPosts = () => {
  const [posts, setPosts] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({
    title: "",
    content: "",
    city: "",
    state: "",
    country: "",
  });
  const [openMenuId, setOpenMenuId] = useState(null);
  const [expandedPostId, setExpandedPostId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const fetchMyPosts = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(`${API_URL}/api/v1/posts/mine`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setPosts(Array.isArray(res.data) ? res.data : res.data.posts || []);
    } catch (err) {
      console.error("Failed to fetch posts:", err.response?.data || err);
      setError(
        err.response?.data?.message ||
          "Unable to load your posts. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyPosts();
  }, []);

  const handleEdit = (post) => {
    setEditId(post._id);
    setEditData({
      title: post.title || "",
      content: post.content || "",
      city: post.location?.city || "",
      state: post.location?.state || "",
      country: post.location?.country || "",
    });
    setOpenMenuId(null);
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditData({
      title: "",
      content: "",
      city: "",
      state: "",
      country: "",
    });
  };

  const updatePost = async (id) => {
    if (!editData.title.trim() || !editData.content.trim()) {
      alert("Please enter a title and post content.");
      return;
    }

    if (!editData.city.trim() || !editData.country.trim()) {
      alert("Please enter the city and country.");
      return;
    }

    try {
      await axios.put(
        `${API_URL}/api/v1/posts/${id}`,
        editData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      cancelEdit();
      await fetchMyPosts();
      alert("Post updated successfully!");
    } catch (err) {
      console.error("Failed to update post:", err.response?.data || err);
      alert(err.response?.data?.message || "Failed to update post.");
    }
  };

  const deletePost = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this post?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/api/v1/posts/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setPosts((prev) => prev.filter((post) => post._id !== id));
      setOpenMenuId(null);

      if (editId === id) cancelEdit();

      alert("Post deleted successfully!");
    } catch (err) {
      console.error("Failed to delete post:", err.response?.data || err);
      alert(err.response?.data?.message || "Failed to delete post.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-rose-50 px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Page heading */}
        <div className="mb-8 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-orange-600">
            Your travel journal
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            My Posts
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
            Every destination has a story. Revisit your memories, update your
            experiences, and share your adventures.
          </p>

          {!loading && !error && (
            <div className="mt-5 inline-flex items-center rounded-full border border-orange-100 bg-white px-4 py-2 text-sm font-medium text-gray-600 shadow-sm">
              {posts.length} {posts.length === 1 ? "story" : "stories"} shared
            </div>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />
            <p className="mt-4 text-sm text-gray-500">
              Loading your travel stories...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="mx-auto max-w-lg rounded-2xl border border-red-100 bg-white p-6 text-center shadow-sm">
            <p className="font-semibold text-red-600">{error}</p>
            <button
              onClick={fetchMyPosts}
              className="mt-4 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700"
            >
              Try again
            </button>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && posts.length === 0 && (
          <div className="mx-auto max-w-lg rounded-3xl border border-dashed border-orange-200 bg-white/80 px-6 py-14 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 text-3xl">
              ✈️
            </div>

            <h2 className="mt-5 text-xl font-bold text-gray-900">
              Your travel journal is waiting!
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              You haven't shared any travel stories yet. Create your first post
              and start collecting your memories.
            </p>

            <button
              onClick={() => (window.location.href = "/create")}
              className="mt-6 rounded-xl bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-orange-700"
            >
              + Create your first post
            </button>
          </div>
        )}

        {/* Posts grid */}
        {!loading && !error && posts.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {posts.map((post) => {
              const username = post.user?.username || "traveler";
              const location = [
                post.location?.city,
                post.location?.state,
                post.location?.country,
              ]
                .filter(Boolean)
                .join(", ");

              const content = post.content || "";
              const isExpanded = expandedPostId === post._id;
              const isEditing = editId === post._id;

              return (
                <article
                  key={post._id}
                  className="group relative flex min-w-0 flex-col overflow-visible rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* User and date */}
                  <div className="flex items-center justify-between gap-3 px-4 py-3">
                    <p className="truncate text-sm font-semibold text-gray-700">
                      @{username}
                    </p>

                    <span className="flex shrink-0 items-center gap-1 text-xs text-gray-400">
                      <FiCalendar />
                      {post.createdAt
                        ? new Date(post.createdAt).toLocaleDateString()
                        : ""}
                    </span>
                  </div>

                  {/* Image */}
                  {post.image ? (
                    <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                      <img
                        src={`${API_URL}/uploads/${post.image}`}
                        alt={post.title || "Travel post"}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60" />
                    </div>
                  ) : (
                    <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-orange-100 via-rose-50 to-amber-100 text-5xl">
                      🌍
                    </div>
                  )}

                  {/* Post content */}
                  <div className="flex flex-1 flex-col p-4">
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <h2 className="min-w-0 break-words text-lg font-bold leading-snug text-gray-900">
                        {post.title}
                      </h2>

                      <div className="relative shrink-0">
                        <button
                          type="button"
                          aria-label="Post options"
                          aria-expanded={openMenuId === post._id}
                          onClick={() =>
                            setOpenMenuId(
                              openMenuId === post._id ? null : post._id
                            )
                          }
                          className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
                        >
                          <HiOutlineDotsVertical size={19} />
                        </button>

                        {openMenuId === post._id && (
                          <div className="absolute right-0 top-10 z-20 w-36 overflow-hidden rounded-xl border border-gray-100 bg-white py-1 shadow-xl">
                            <button
                              type="button"
                              onClick={() => handleEdit(post)}
                              className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-gray-700 transition hover:bg-orange-50 hover:text-orange-700"
                            >
                              <FiEdit2 />
                              Edit post
                            </button>

                            <button
                              type="button"
                              onClick={() => deletePost(post._id)}
                              className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-red-600 transition hover:bg-red-50"
                            >
                              <FiTrash2 />
                              Delete post
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {location && (
                      <p className="mb-3 flex items-start gap-2 text-xs leading-5 text-gray-500">
                        <FiMapPin className="mt-0.5 shrink-0 text-orange-500" />
                        <span>{location}</span>
                      </p>
                    )}

                    {isEditing ? (
                      <div className="space-y-3">
                        <input
                          type="text"
                          maxLength={100}
                          value={editData.title}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              title: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                          placeholder="Post title"
                        />

                        <textarea
                          rows={4}
                          maxLength={2000}
                          value={editData.content}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              content: e.target.value,
                            })
                          }
                          className="w-full resize-y rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                          placeholder="Write your travel story..."
                        />

                        <input
                          type="text"
                          value={editData.city}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              city: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none focus:border-orange-400"
                          placeholder="City"
                        />

                        <input
                          type="text"
                          value={editData.state}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              state: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none focus:border-orange-400"
                          placeholder="State (optional)"
                        />

                        <input
                          type="text"
                          value={editData.country}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              country: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none focus:border-orange-400"
                          placeholder="Country"
                        />

                        <div className="flex gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => updatePost(post._id)}
                            className="flex-1 rounded-lg bg-green-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-green-700"
                          >
                            Save changes
                          </button>

                          <button
                            type="button"
                            onClick={cancelEdit}
                            className="rounded-lg bg-gray-100 px-3 py-2 text-sm font-semibold text-gray-600 transition hover:bg-gray-200"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p className="break-words text-sm leading-6 text-gray-600">
                          {isExpanded
                            ? content
                            : `${content.slice(0, 100)}${
                                content.length > 100 ? "..." : ""
                              }`}
                        </p>

                        {content.length > 100 && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedPostId(
                                isExpanded ? null : post._id
                              )
                            }
                            className="mt-2 self-start text-sm font-semibold text-orange-600 transition hover:text-orange-700"
                          >
                            {isExpanded ? "Show less" : "Read more"}
                          </button>
                        )}
                      </>
                    )}

                    <div className="mt-auto pt-4">
                      <div className="h-px bg-gray-100" />
                      <p className="mt-3 text-xs text-gray-400">
                        A memory from your journey ✨
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyPosts;