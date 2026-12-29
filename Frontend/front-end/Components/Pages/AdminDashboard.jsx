import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  HiOutlineViewGrid,
  HiOutlinePhotograph,
  HiOutlineUsers,
  HiOutlineLogout,
  HiOutlineSearch,
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiOutlineTrash,
  HiOutlineShieldCheck,
  HiOutlineRefresh,
  HiOutlineMenuAlt2,
  HiOutlineX,
} from "react-icons/hi";

const API_URL = "https://roamandrelish-backend.onrender.com/api/v1";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const currentUser = JSON.parse(localStorage.getItem("user") || "null");

  const [activeTab, setActiveTab] = useState("dashboard");
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [postFilter, setPostFilter] = useState("all");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [actionId, setActionId] = useState(null);

  const authConfig = {
    headers: { Authorization: `Bearer ${token}` },
  };

  const fetchPosts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(`${API_URL}/admin/posts`, authConfig);
      setPosts(Array.isArray(res.data) ? res.data : res.data.posts || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load posts. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, [token]);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(`${API_URL}/admin/users`, authConfig);
      setUsers(Array.isArray(res.data) ? res.data : res.data.users || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load users. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (activeTab === "posts" || activeTab === "dashboard") {
      fetchPosts();
    }

    if (activeTab === "users") {
      fetchUsers();
    }
  }, [activeTab, fetchPosts, fetchUsers]);

  const approvePost = async (id) => {
    try {
      setActionId(id);
      await axios.put(
        `${API_URL}/admin/approve/${id}`,
        {},
        authConfig
      );
      await fetchPosts();
    } catch (err) {
      alert(err.response?.data?.message || "Unable to approve this post.");
    } finally {
      setActionId(null);
    }
  };

  const deletePost = async (id) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      setActionId(id);
      await axios.delete(`${API_URL}/admin/post/${id}`, authConfig);
      setPosts((prev) => prev.filter((post) => post._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Unable to delete this post.");
    } finally {
      setActionId(null);
    }
  };

  const changeRole = async (id, role) => {
    if (
      !window.confirm(
        `Are you sure you want to change this user's role to ${role}?`
      )
    ) {
      return;
    }

    try {
      setActionId(id);
      await axios.put(
        `${API_URL}/admin/user/role/${id}`,
        { role },
        authConfig
      );
      await fetchUsers();
    } catch (err) {
      alert(err.response?.data?.message || "Unable to update user role.");
    } finally {
      setActionId(null);
    }
  };

  const deleteUser = async (user) => {
    if (
      currentUser?._id === user._id ||
      currentUser?.id === user._id
    ) {
      alert("You cannot delete your own account from the admin dashboard.");
      return;
    }

    if (
      !window.confirm(
        `Delete ${user.username || user.email}? This action cannot be undone.`
      )
    ) {
      return;
    }

    try {
      setActionId(user._id);
      await axios.delete(`${API_URL}/admin/user/${user._id}`, authConfig);
      setUsers((prev) => prev.filter((item) => item._id !== user._id));
    } catch (err) {
      alert(err.response?.data?.message || "Unable to delete this user.");
    } finally {
      setActionId(null);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const openTab = (tab) => {
    setActiveTab(tab);
    setSearch("");
    setSidebarOpen(false);
    setError("");
  };

  const filteredPosts = posts.filter((post) => {
    const query = search.toLowerCase();

    const matchesSearch = [
      post.title,
      post.content,
      post.user?.username,
      post.location?.city,
      post.location?.country,
    ]
      .filter(Boolean)
      .some((value) => String(value).toLowerCase().includes(query));

    const matchesStatus =
      postFilter === "all" ||
      (postFilter === "approved" && post.isApproved) ||
      (postFilter === "pending" && !post.isApproved);

    return matchesSearch && matchesStatus;
  });

  const filteredUsers = users.filter((user) =>
    [user.username, user.email, user.role]
      .filter(Boolean)
      .some((value) => String(value).toLowerCase().includes(search.toLowerCase()))
  );

  const navItems = [
    { id: "dashboard", label: "Overview", icon: HiOutlineViewGrid },
    { id: "posts", label: "Post Management", icon: HiOutlinePhotograph },
    { id: "users", label: "User Management", icon: HiOutlineUsers },
  ];

  const statCards = [
    {
      title: "Total Posts",
      value: posts.length,
      icon: HiOutlinePhotograph,
      color: "bg-blue-50 text-blue-600",
      note: "All submitted posts",
    },
    {
      title: "Pending Review",
      value: posts.filter((post) => !post.isApproved).length,
      icon: HiOutlineClock,
      color: "bg-amber-50 text-amber-600",
      note: "Awaiting approval",
    },
    {
      title: "Approved Posts",
      value: posts.filter((post) => post.isApproved).length,
      icon: HiOutlineCheckCircle,
      color: "bg-emerald-50 text-emerald-600",
      note: "Visible to the community",
    },
    {
      title: "Registered Users",
      value: users.length,
      icon: HiOutlineUsers,
      color: "bg-purple-50 text-purple-600",
      note: "Community members",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      {/* Mobile header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-4 shadow-sm lg:hidden">
        <div>
          <p className="text-lg font-extrabold">
            Roam <span className="text-orange-500">&</span> Relish
          </p>
          <p className="text-xs text-slate-500">Administration</p>
        </div>

        <button
          onClick={() => setSidebarOpen((prev) => !prev)}
          className="rounded-xl border border-slate-200 p-2"
          aria-label="Toggle admin navigation"
        >
          {sidebarOpen ? <HiOutlineX size={22} /> : <HiOutlineMenuAlt2 size={22} />}
        </button>
      </header>

      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-slate-950 text-white transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0`}
        >
          <div className="border-b border-white/10 px-6 py-7">
            <p className="text-xl font-extrabold tracking-tight">
              Roam <span className="text-orange-400">&</span> Relish
            </p>
            <p className="mt-1 text-xs tracking-wide text-slate-400">
              ADMIN CONTROL CENTER
            </p>
          </div>

          <div className="px-4 pt-7">
            <p className="mb-3 px-3 text-xs font-bold uppercase tracking-widest text-slate-500">
              Workspace
            </p>

            <nav className="space-y-2">
              {navItems.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => openTab(id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                    activeTab === id
                      ? "bg-orange-500 text-white shadow-lg shadow-orange-950/30"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={20} />
                  {label}
                  {id === "posts" &&
                    posts.some((post) => !post.isApproved) && (
                      <span className="ml-auto rounded-full bg-white/20 px-2 py-0.5 text-xs">
                        {posts.filter((post) => !post.isApproved).length}
                      </span>
                    )}
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-auto border-t border-white/10 p-4">
            <div className="mb-4 flex items-center gap-3 rounded-xl bg-white/5 p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 font-bold">
                {(currentUser?.username || "A").charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">
                  {currentUser?.username || "Administrator"}
                </p>
                <p className="text-xs text-slate-400">Administrator</p>
              </div>
              <HiOutlineShieldCheck className="ml-auto shrink-0 text-emerald-400" size={20} />
            </div>

            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-red-500/10 hover:text-red-400"
            >
              <HiOutlineLogout size={20} />
              Logout
            </button>
          </div>
        </aside>

        {sidebarOpen && (
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          />
        )}

        {/* Main content */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-9">
          <div className="mx-auto max-w-7xl">
            {/* Page heading */}
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="mb-2 text-sm font-semibold text-orange-600">
                  ADMINISTRATION / {activeTab.toUpperCase()}
                </p>

                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  {activeTab === "dashboard"
                    ? "Dashboard Overview"
                    : activeTab === "posts"
                    ? "Post Management"
                    : "User Management"}
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                  Manage your travel community from one place.
                </p>
              </div>

              <button
                onClick={() =>
                  activeTab === "users" ? fetchUsers() : fetchPosts()
                }
                disabled={loading}
                className="flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold shadow-sm transition hover:bg-slate-50 disabled:opacity-50 sm:self-auto"
              >
                <HiOutlineRefresh className={loading ? "animate-spin" : ""} size={18} />
                Refresh
              </button>
            </div>

            {/* Error state */}
            {error && (
              <div className="mb-6 flex flex-col gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between">
                <span>{error}</span>
                <button
                  onClick={() =>
                    activeTab === "users" ? fetchUsers() : fetchPosts()
                  }
                  className="self-start font-semibold underline sm:self-auto"
                >
                  Retry
                </button>
              </div>
            )}

            {/* Statistics */}
            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {statCards.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.title}
                    className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-slate-500">
                          {stat.title}
                        </p>
                        <p className="mt-3 text-3xl font-extrabold text-slate-900">
                          {stat.value}
                        </p>
                      </div>

                      <div className={`rounded-xl p-3 ${stat.color}`}>
                        <Icon size={23} />
                      </div>
                    </div>

                    <p className="mt-3 text-xs text-slate-400">{stat.note}</p>
                  </div>
                );
              })}
            </div>

            {/* Dashboard overview */}
            {activeTab === "dashboard" && (
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">
                        Recent Posts
                      </h2>
                      <p className="mt-1 text-sm text-slate-500">
                        Latest submissions from your community
                      </p>
                    </div>

                    <button
                      onClick={() => openTab("posts")}
                      className="shrink-0 text-sm font-semibold text-orange-600 hover:text-orange-700"
                    >
                      View all
                    </button>
                  </div>

                  {loading ? (
                    <p className="py-8 text-center text-sm text-slate-500">
                      Loading posts...
                    </p>
                  ) : posts.length === 0 ? (
                    <p className="py-8 text-center text-sm text-slate-500">
                      No posts found.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {posts.slice(0, 5).map((post) => (
                        <div
                          key={post._id}
                          className="flex items-center gap-3 rounded-xl border border-slate-100 p-3"
                        >
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-xl">
                            🌍
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-slate-800">
                              {post.title || post.content || "Untitled post"}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              @{post.user?.username || "Unknown user"}
                            </p>
                          </div>

                          <span
                            className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                              post.isApproved
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-amber-50 text-amber-700"
                            }`}
                          >
                            {post.isApproved ? "Approved" : "Pending"}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="text-lg font-bold text-slate-900">
                    Quick Actions
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Common administration tasks
                  </p>

                  <div className="mt-5 space-y-3">
                    <button
                      onClick={() => openTab("posts")}
                      className="flex w-full items-center gap-3 rounded-xl border border-slate-200 p-4 text-left transition hover:border-orange-200 hover:bg-orange-50"
                    >
                      <HiOutlinePhotograph size={22} className="text-orange-600" />
                      <span>
                        <span className="block text-sm font-semibold">
                          Review posts
                        </span>
                        <span className="mt-1 block text-xs text-slate-500">
                          Approve or remove submissions
                        </span>
                      </span>
                    </button>

                    <button
                      onClick={() => openTab("users")}
                      className="flex w-full items-center gap-3 rounded-xl border border-slate-200 p-4 text-left transition hover:border-purple-200 hover:bg-purple-50"
                    >
                      <HiOutlineUsers size={22} className="text-purple-600" />
                      <span>
                        <span className="block text-sm font-semibold">
                          Manage users
                        </span>
                        <span className="mt-1 block text-xs text-slate-500">
                          Review accounts and permissions
                        </span>
                      </span>
                    </button>
                  </div>
                </section>
              </div>
            )}

            {/* Post management */}
            {activeTab === "posts" && (
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      All Posts
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Review and moderate community submissions.
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="relative">
                      <HiOutlineSearch
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        size={18}
                      />
                      <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search posts..."
                        className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-orange-400 sm:w-56"
                      />
                    </div>

                    <select
                      value={postFilter}
                      onChange={(e) => setPostFilter(e.target.value)}
                      className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-400"
                    >
                      <option value="all">All statuses</option>
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                    </select>
                  </div>
                </div>

                {loading ? (
                  <div className="py-16 text-center text-sm text-slate-500">
                    Loading posts...
                  </div>
                ) : filteredPosts.length === 0 ? (
                  <div className="py-16 text-center">
                    <HiOutlinePhotograph
                      className="mx-auto text-slate-300"
                      size={40}
                    />
                    <p className="mt-3 font-semibold text-slate-700">
                      No matching posts
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Try changing your search or status filter.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left">
                      <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                        <tr>
                          <th className="px-5 py-4">Post / User</th>
                          <th className="px-5 py-4">Location</th>
                          <th className="px-5 py-4">Date</th>
                          <th className="px-5 py-4">Status</th>
                          <th className="px-5 py-4">Actions</th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-slate-100">
                        {filteredPosts.map((post) => (
                          <tr key={post._id} className="transition hover:bg-slate-50/70">
                            <td className="max-w-xs px-5 py-4">
                              <p className="truncate text-sm font-semibold text-slate-800">
                                {post.title || "Untitled post"}
                              </p>
                              <p className="mt-1 truncate text-xs text-slate-500">
                                @{post.user?.username || "Unknown user"}
                              </p>
                              <p className="mt-1 line-clamp-2 text-xs text-slate-400">
                                {post.content}
                              </p>
                            </td>

                            <td className="px-5 py-4 text-sm text-slate-600">
                              {[post.location?.city, post.location?.country]
                                .filter(Boolean)
                                .join(", ") || "—"}
                            </td>

                            <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                              {post.createdAt
                                ? new Date(post.createdAt).toLocaleDateString()
                                : "—"}
                            </td>

                            <td className="px-5 py-4">
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                                  post.isApproved
                                    ? "bg-emerald-50 text-emerald-700"
                                    : "bg-amber-50 text-amber-700"
                                }`}
                              >
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    post.isApproved
                                      ? "bg-emerald-500"
                                      : "bg-amber-500"
                                  }`}
                                />
                                {post.isApproved ? "Approved" : "Pending"}
                              </span>
                            </td>

                            <td className="px-5 py-4">
                              <div className="flex items-center gap-2">
                                {!post.isApproved && (
                                  <button
                                    onClick={() => approvePost(post._id)}
                                    disabled={actionId === post._id}
                                    title="Approve post"
                                    className="rounded-lg bg-emerald-50 p-2 text-emerald-700 transition hover:bg-emerald-100 disabled:opacity-50"
                                  >
                                    <HiOutlineCheckCircle size={19} />
                                  </button>
                                )}

                                <button
                                  onClick={() => deletePost(post._id)}
                                  disabled={actionId === post._id}
                                  title="Delete post"
                                  className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                                >
                                  <HiOutlineTrash size={18} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            )}

            {/* User management */}
            {activeTab === "users" && (
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Registered Users
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Manage community accounts and roles.
                    </p>
                  </div>

                  <div className="relative">
                    <HiOutlineSearch
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      size={18}
                    />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search users..."
                      className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-orange-400 sm:w-64"
                    />
                  </div>
                </div>

                {loading ? (
                  <div className="py-16 text-center text-sm text-slate-500">
                    Loading users...
                  </div>
                ) : filteredUsers.length === 0 ? (
                  <div className="py-16 text-center text-sm text-slate-500">
                    No matching users found.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[650px] text-left">
                      <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                        <tr>
                          <th className="px-5 py-4">User</th>
                          <th className="px-5 py-4">Email</th>
                          <th className="px-5 py-4">Role</th>
                          <th className="px-5 py-4">Actions</th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-slate-100">
                        {filteredUsers.map((user) => {
                          const isCurrentUser =
                            currentUser?._id === user._id ||
                            currentUser?.id === user._id;

                          return (
                            <tr key={user._id} className="transition hover:bg-slate-50/70">
                              <td className="px-5 py-4">
                                <div className="flex items-center gap-3">
                                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-700">
                                    {(user.username || user.email || "U")
                                      .charAt(0)
                                      .toUpperCase()}
                                  </div>

                                  <div>
                                    <p className="text-sm font-semibold text-slate-800">
                                      {user.username || "Unnamed user"}
                                    </p>
                                    {isCurrentUser && (
                                      <p className="text-xs text-orange-600">
                                        Your account
                                      </p>
                                    )}
                                  </div>
                                </div>
                              </td>

                              <td className="px-5 py-4 text-sm text-slate-600">
                                {user.email}
                              </td>

                              <td className="px-5 py-4">
                                <span
                                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                                    user.role === "admin"
                                      ? "bg-purple-50 text-purple-700"
                                      : "bg-slate-100 text-slate-600"
                                  }`}
                                >
                                  {user.role || "user"}
                                </span>
                              </td>

                              <td className="px-5 py-4">
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() =>
                                      changeRole(
                                        user._id,
                                        user.role === "admin" ? "user" : "admin"
                                      )
                                    }
                                    disabled={actionId === user._id || isCurrentUser}
                                    title={
                                      isCurrentUser
                                        ? "You cannot change your own role"
                                        : "Toggle user role"
                                    }
                                    className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-40"
                                  >
                                    Make {user.role === "admin" ? "User" : "Admin"}
                                  </button>

                                  <button
                                    onClick={() => deleteUser(user)}
                                    disabled={actionId === user._id || isCurrentUser}
                                    title={
                                      isCurrentUser
                                        ? "You cannot delete your own account"
                                        : "Delete user"
                                    }
                                    className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-40"
                                  >
                                    <HiOutlineTrash size={17} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
