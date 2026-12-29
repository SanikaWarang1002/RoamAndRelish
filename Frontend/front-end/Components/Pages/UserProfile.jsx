import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "https://roamandrelish-backend.onrender.com";

const UserProfile = () => {
  const { username } = useParams();

  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await axios.get(
          `${API_URL}/api/v1/posts/profile/${encodeURIComponent(username)}`
        );

        setUser(res.data.user);
        setPosts(res.data.posts || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load this profile."
        );
      } finally {
        setLoading(false);
      }
    };

    if (username) fetchProfile();
  }, [username]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading profile...
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-4 px-4">
        <p className="text-red-400">{error || "Profile not found."}</p>
        <Link to="/" className="text-emerald-400 hover:underline">
          Back to home
        </Link>
      </div>
    );
  }

  const profileImage = user.profileImage
    ? user.profileImage.startsWith("http")
      ? user.profileImage
      : `${API_URL}/uploads/${user.profileImage}`
    : "https://placehold.co/160x160/1f2937/ffffff?text=User";

  return (
    <div className="min-h-screen bg-black text-white px-4 md:px-16 py-10">
      <div className="max-w-5xl mx-auto">
        
{/* PROFILE HEADER */}
<div className="relative mb-10 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-gray-900 to-emerald-950 p-6 sm:p-8 md:p-10 shadow-2xl">

  {/* Decorative background */}
  <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-emerald-400/10 blur-3xl" />
  <div className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />

  <div className="relative flex flex-col sm:flex-row items-center sm:items-start gap-6 md:gap-10">

    {/* Profile Picture */}
    <div className="shrink-0 rounded-full bg-gradient-to-br from-emerald-400 via-teal-400 to-blue-500 p-1 shadow-lg shadow-emerald-500/20">
      <img
        src={profileImage}
        alt={`${user.username}'s profile`}
        className="h-28 w-28 sm:h-32 sm:w-32 md:h-36 md:w-36 rounded-full border-4 border-slate-900 object-cover"
      />
    </div>

    {/* User Information */}
    <div className="min-w-0 flex-1 text-center sm:text-left">

      {/* Username */}
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400">
        Travel Explorer
      </p>

      <h1 className="break-words text-2xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl">
        @{user.username}
      </h1>

      {/* Bio */}
      <p className="mx-auto mt-3 max-w-xl whitespace-pre-wrap text-sm leading-7 text-slate-300 sm:mx-0 sm:text-base">
        {user.bio || "🌍 Exploring new places, discovering cultures, and collecting memories."}
      </p>

      {/* Profile Stats */}
      <div className="mt-6 grid w-full max-w-md grid-cols-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
        
        <div className="px-2 py-4 text-center transition hover:bg-white/[0.06] sm:px-4">
          <p className="text-xl font-extrabold text-white sm:text-2xl">
            {posts.length}
          </p>
          <p className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
            Posts
          </p>
        </div>

        <div className="border-x border-white/10 px-2 py-4 text-center transition hover:bg-white/[0.06] sm:px-4">
          <p className="text-xl font-extrabold text-white sm:text-2xl">
            {user.followersCount ?? 0}
          </p>
          <p className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
            Followers
          </p>
        </div>

        <div className="px-2 py-4 text-center transition hover:bg-white/[0.06] sm:px-4">
          <p className="text-xl font-extrabold text-white sm:text-2xl">
            {user.followingCount ?? 0}
          </p>
          <p className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
            Following
          </p>
        </div>

      </div>
    </div>
  </div>
</div>


        {/* Posts */}
        <h2 className="text-xl font-semibold mb-5">Travel posts</h2>

       {posts.length > 0 ? (
  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
    {posts.map((post) => (
      <div
        key={post._id}
        className="overflow-hidden rounded-xl bg-gray-900 border border-gray-800 shadow-md hover:shadow-xl transition-shadow duration-300"
      >
        {/* Post Image */}
        {post.image ? (
          <img
            src={`${API_URL}/uploads/${post.image}`}
            alt={post.title || "Travel post"}
            className="w-full aspect-square object-cover transition-transform duration-300 hover:scale-105"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="w-full aspect-square flex items-center justify-center text-gray-500 bg-gray-800">
            No image available
          </div>
        )}

        {/* Post Details — Always Visible Below Image */}
        <div className="p-4">
          <h3 className="font-semibold text-white text-base md:text-lg line-clamp-2">
            {post.title || "Travel post"}
          </h3>

          <p className="text-sm text-gray-300 mt-2 line-clamp-3">
            {post.content}
          </p>

          {post.location?.city && (
            <p className="text-sm text-emerald-400 mt-3">
              📍 {post.location.city}
              {post.location.country && `, ${post.location.country}`}
            </p>
          )}
        </div>
      </div>
    ))}
  </div>
) : (
          <div className="text-center py-16 text-gray-400">
            <p className="text-lg">No approved posts yet.</p>
            <p className="text-sm mt-2">
              Travel posts will appear here once approved.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
