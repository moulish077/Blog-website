function Home() {
  const posts = [
    {
      title: "AI in Modern Web Development",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
      description: "Learn how AI is transforming modern websites.",
      category: "AI",
      author: "Moulish T",
    },

    {
      title: "Best Coding Practices",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
      description: "Improve your code quality and productivity.",
      category: "Programming",
      author: "Sophia Lee",
    },

    {
      title: "Future of Blogging",
      image:
        "https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=1200&auto=format&fit=crop",
      description: "Discover the next generation of content creation.",
      category: "Technology",
      author: "James Carter",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F6FFF8]">

      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">

        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

          <h1 className="text-3xl font-extrabold text-green-500">
            BlogVerse
          </h1>

          <div className="hidden md:flex gap-8 font-medium">

            <a href="#home" className="hover:text-green-500">
              Home
            </a>

            <a href="#articles" className="hover:text-green-500">
              Articles
            </a>

            <a href="#categories" className="hover:text-green-500">
              Categories
            </a>

            <a href="#authors" className="hover:text-green-500">
              Authors
            </a>

            <a href="#contact" className="hover:text-green-500">
              Contact
            </a>

          </div>

          <button className="bg-green-500 text-white px-5 py-2 rounded-xl hover:bg-green-600">
            Login
          </button>

        </div>

      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="max-w-7xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-12 items-center"
      >

        <div>

          <p className="text-green-500 font-bold uppercase tracking-wider mb-4">
            Modern Blogging Platform
          </p>

          <h1 className="text-6xl font-black leading-tight">
            Create & Share Your Ideas
          </h1>

          <p className="mt-6 text-xl text-gray-600 leading-relaxed">
            A real-world blogging platform with comments,
            authentication, analytics, and beautiful UI.
          </p>

          <div className="flex gap-5 mt-8">

            <button className="bg-green-500 text-white px-8 py-4 rounded-2xl hover:bg-green-600">
              Start Reading
            </button>

            <button className="border border-green-500 text-green-500 px-8 py-4 rounded-2xl hover:bg-green-50">
              Create Blog
            </button>

          </div>

        </div>

        <div>

          <img
            src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1200&auto=format&fit=crop"
            alt="Blog"
            className="rounded-[2rem] shadow-2xl"
          />

        </div>

      </section>

      {/* Search */}
      <section className="max-w-5xl mx-auto px-8 mb-16">

        <div className="bg-white rounded-3xl shadow-lg p-5 flex gap-4">

          <input
            type="text"
            placeholder="Search articles..."
            className="flex-1 border border-gray-200 rounded-2xl px-5 py-4 outline-none"
          />

          <button className="bg-green-500 text-white px-8 py-4 rounded-2xl">
            Search
          </button>

        </div>

      </section>

      {/* Categories */}
      <section
        id="categories"
        className="max-w-7xl mx-auto px-8 pb-20"
      >

        <h2 className="text-4xl font-bold mb-10">
          Popular Categories
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          {["AI", "Programming", "Cyber Security", "UI/UX"].map(
            (item, index) => (

              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-2 transition"
              >

                <div className="text-5xl mb-5">📚</div>

                <h3 className="text-2xl font-bold">
                  {item}
                </h3>

                <p className="mt-3 text-gray-500">
                  Explore trending articles.
                </p>

              </div>
            )
          )}

        </div>

      </section>

      {/* Articles */}
      <section
        id="articles"
        className="max-w-7xl mx-auto px-8 pb-20"
      >

        <div className="flex justify-between items-center mb-10">

          <h2 className="text-4xl font-bold">
            Latest Articles
          </h2>

          <button className="text-green-500 font-bold">
            View All
          </button>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {posts.map((post, index) => (

            <div
              key={index}
              className="bg-white rounded-[2rem] overflow-hidden shadow-xl hover:-translate-y-2 transition"
            >

              <img
                src={post.image}
                className="h-60 w-full object-cover"
              />

              <div className="p-6">

                <span className="bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm font-bold">
                  {post.category}
                </span>

                <h3 className="text-2xl font-bold mt-5">
                  {post.title}
                </h3>

                <p className="mt-4 text-gray-600">
                  {post.description}
                </p>

                <div className="flex justify-between items-center mt-6">

                  <span className="text-gray-500">
                    By {post.author}
                  </span>

                  <button className="text-green-500 font-bold">
                    Read More →
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* Authors */}
      <section
        id="authors"
        className="max-w-7xl mx-auto px-8 pb-20"
      >

        <h2 className="text-4xl font-bold mb-10">
          Featured Authors
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {["Moulish T", "Sophia", "James"].map((author, index) => (

            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-lg text-center"
            >

              <img
                src={`https://randomuser.me/api/portraits/men/${30 + index}.jpg`}
                className="w-24 h-24 rounded-full mx-auto"
              />

              <h3 className="text-2xl font-bold mt-5">
                {author}
              </h3>

              <p className="text-gray-500 mt-2">
                Content Creator
              </p>

            </div>

          ))}

        </div>

      </section>

      {/* Contact */}
      <section
        id="contact"
        className="max-w-5xl mx-auto px-8 pb-20"
      >

        <div className="bg-white p-10 rounded-3xl shadow-xl">

          <h2 className="text-4xl font-bold mb-8">
            Contact Us
          </h2>

          <div className="grid gap-5">

            <input
              type="text"
              placeholder="Your Name"
              className="border p-4 rounded-2xl"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="border p-4 rounded-2xl"
            />

            <textarea
              placeholder="Your Message"
              rows="5"
              className="border p-4 rounded-2xl"
            ></textarea>

            <button className="bg-green-500 text-white py-4 rounded-2xl hover:bg-green-600">
              Send Message
            </button>

          </div>

        </div>

      </section>

      {/* Newsletter */}
      <section className="max-w-6xl mx-auto px-8 pb-20">

        <div className="bg-gradient-to-r from-green-500 to-emerald-400 rounded-[2rem] p-12 text-center text-white shadow-2xl">

          <h2 className="text-5xl font-black">
            Join 120K+ Readers
          </h2>

          <p className="mt-5 text-xl">
            Subscribe for latest blogs and updates.
          </p>

          <div className="flex gap-4 mt-8 max-w-2xl mx-auto">

            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-5 py-4 rounded-2xl text-black outline-none"
            />

            <button className="bg-white text-green-500 px-8 py-4 rounded-2xl font-bold">
              Subscribe
            </button>

          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="bg-white border-t py-8 text-center text-gray-500">

        © 2026 BlogVerse. All rights reserved.

      </footer>

    </div>
  );
}

export default Home;