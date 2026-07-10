import { useState } from "react";
import Container from "../../common/Container";
import Card from "../../common/Card";
import Button from "../../common/Button";
import blogs from "../../../data/blogs";

// Lucide-like lightweight SVG icons for UI accuracy
const SearchIcon = () => (
  <svg
    className="w-4 h-4 text-white"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);
const CalendarIcon = () => (
  <svg
    className="w-4 h-4 text-gray-400 mr-1.5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
    />
  </svg>
);
const ClockIcon = () => (
  <svg
    className="w-4 h-4 text-gray-400 mr-1.5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);
const PaperPlaneIcon = () => (
  <svg
    className="w-5 h-5 text-[#C9A35A] mx-auto mb-2"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
    />
  </svg>
);

export default function ArticlesGrid() {
  const [activeCategory, setActiveCategory] = useState("All Articles");

  const categories = [
    { name: "All Articles", count: 32 },
    { name: "Marketing", count: 8 },
    { name: "Strategy", count: 6 },
    { name: "Branding", count: 5 },
    { name: "Websites", count: 4 },
    { name: "Social Media", count: 4 },
    { name: "Storytelling", count: 3 },
    { name: "Business Tips", count: 2 },
  ];

  const popularPosts = [
    {
      title: "AI Website Builders vs Traditional Platforms",
      date: "10 May 2025",
      image:
        "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=150&auto=format&fit=crop&q=60",
    },
    {
      title: "Why Your Business Needs a Clear Plan",
      date: "26 Apr 2025",
      image:
        "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=150&auto=format&fit=crop&q=60",
    },
    {
      title: "5 Marketing Mistakes Small Businesses",
      date: "3 May 2025",
      image:
        "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=150&auto=format&fit=crop&q=60",
    },
  ];

  return (
    <section className="py-12 bg-[#F9F7F4] min-h-screen font-sans">
      <Container>
        {/* --- TOP CATEGORY FILTER BAR --- */}
        <div className="flex flex-wrap items-center justify-start gap-2 pb-8 mb-10 border-b border-gray-200/60">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`px-5 py-2.5 text-sm font-medium rounded transition-all duration-200 ${
                activeCategory === cat.name
                  ? "bg-[#0B1F33] text-white shadow-sm"
                  : "text-[#555] hover:text-[#0B1F33] bg-transparent"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* --- MAIN RESPONSIVE SPLIT LAYOUT --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: ARTICLES GRID & PAGINATION (Spans 8/12 cols on large screens) */}
          <div className="lg:col-span-8 xl:col-span-9">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {blogs.map((blog) => (
                <Card
                  key={blog.id}
                  className="bg-white rounded-none border border-gray-100 shadow-sm flex flex-col h-full overflow-hidden p-5"
                >
                  {/* Aspect Ratio Responsive Image */}
                  <div
                    className="w-full aspect-[4/3] bg-cover bg-center transition-transform duration-300 hover:scale-[1.02]"
                    style={{
                      backgroundImage: `url(${blog.image || "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&auto=format&fit=crop&q=80"})`,
                    }}
                  />

                  {/* Meta Category */}
                  <p className="mt-5 text-xs font-bold uppercase tracking-widest text-[#C9A35A]">
                    {blog.category}
                  </p>

                  {/* Title */}
                  <h3 className="mt-2 text-lg font-bold text-[#0B1F33] leading-snug line-clamp-2 hover:text-[#C9A35A] cursor-pointer transition-colors">
                    {blog.title}
                  </h3>

                  {/* Excerpt Descriptor */}
                  <p className="mt-3 text-sm leading-relaxed text-[#555] flex-grow line-clamp-3">
                    {blog.description}
                  </p>

                  {/* Footer Stats */}
                  <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-[#666]">
                    <div className="flex items-center">
                      <CalendarIcon />
                      <span>{blog.date}</span>
                    </div>
                    <div className="flex items-center">
                      <ClockIcon />
                      <span>{blog.readTime || "5 min read"}</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* --- PAGINATION BAR --- */}
            <div className="mt-12 flex items-center justify-center sm:justify-start gap-2">
              <button className="w-10 h-10 flex items-center justify-center bg-[#0B1F33] text-white text-sm font-semibold">
                1
              </button>
              <button className="w-10 h-10 flex items-center justify-center bg-white border border-gray-200 text-gray-700 text-sm font-semibold hover:bg-gray-50">
                2
              </button>
              <button className="w-10 h-10 flex items-center justify-center bg-white border border-gray-200 text-gray-700 text-sm font-semibold hover:bg-gray-50">
                3
              </button>
              <span className="px-1 text-gray-400">...</span>
              <button className="w-10 h-10 flex items-center justify-center bg-white border border-gray-200 text-gray-700 text-sm font-semibold hover:bg-gray-50">
                8
              </button>
              <button className="px-4 h-10 flex items-center justify-center bg-white border border-gray-200 text-gray-700 text-sm font-semibold hover:bg-gray-50 rounded-r">
                Next &rarr;
              </button>
            </div>
          </div>

          {/* RIGHT: SIDEBAR WIDGETS (Spans 4/12 cols on large screens) */}
          <div className="lg:col-span-4 xl:col-span-3 space-y-8">
            {/* Widget 1: Search Box */}
            <div className="bg-white border border-gray-100 p-5 shadow-sm">
              <div className="flex">
                <input
                  type="text"
                  placeholder="Search articles..."
                  className="w-full px-4 py-2.5 text-sm bg-[#F9F7F4] border border-gray-200/80 focus:outline-none focus:border-gray-400 text-gray-800"
                />
                <button className="bg-[#0B1F33] px-4 flex items-center justify-center hover:bg-[#122e4a] transition-colors">
                  <SearchIcon />
                </button>
              </div>
            </div>

            {/* Widget 2: Categories Count List */}
            <div className="bg-white border border-gray-100 p-6 shadow-sm">
              <h4 className="text-base font-bold text-[#0B1F33] mb-4 pb-2 border-b border-gray-100">
                Categories
              </h4>
              <div className="space-y-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => setActiveCategory(cat.name)}
                    className={`w-full flex items-center justify-between py-2 text-sm text-left transition-colors ${
                      activeCategory === cat.name
                        ? "text-[#C9A35A] font-semibold"
                        : "text-[#555] hover:text-[#0B1F33]"
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className="text-xs text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">
                      ({cat.count})
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Widget 3: Popular Posts */}
            <div className="bg-white border border-gray-100 p-6 shadow-sm">
              <h4 className="text-base font-bold text-[#0B1F33] mb-4 pb-2 border-b border-gray-100">
                Popular Posts
              </h4>
              <div className="space-y-4">
                {popularPosts.map((post, idx) => (
                  <div key={idx} className="flex gap-3 group cursor-pointer">
                    <img
                      src={post.image}
                      alt=""
                      className="w-16 h-16 object-cover bg-gray-100 flex-shrink-0"
                    />
                    <div>
                      <h5 className="text-xs font-bold text-[#0B1F33] leading-snug group-hover:text-[#C9A35A] transition-colors line-clamp-2">
                        {post.title}
                      </h5>
                      <span className="text-[11px] text-gray-400 mt-1 block">
                        {post.date}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Widget 4: Newsletter Box */}
            <div className="bg-[#0B1F33] text-white p-6 text-center shadow-md">
              <PaperPlaneIcon />
              <h4 className="text-lg font-bold tracking-wide">Stay Inspired</h4>
              <p className="text-xs text-gray-300 mt-2 mb-5 leading-relaxed max-w-xs mx-auto">
                Get practical tips and insights straight to your inbox.
              </p>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full px-4 py-2.5 text-xs text-gray-900 placeholder-gray-400 bg-white focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-[#C9A35A] hover:bg-[#b08e4e] text-white font-semibold py-2.5 text-xs tracking-wider transition-colors uppercase"
                >
                  Subscribe
                </button>
              </form>
              <p className="text-[10px] text-gray-400 mt-4">
                No spam. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
