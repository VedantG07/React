import Header from "../common/Header";
import Footer from "../common/Footer";

const products = [
  {
    name: "Everyday Canvas Tote",
    category: "Accessories",
    price: "$32",
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85",
    badge: "Bestseller",
  },
  {
    name: "Stoneware Coffee Cup",
    category: "Home goods",
    price: "$24",
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=85",
    badge: "",
  },
  {
    name: "Minimal Desk Lamp",
    category: "Home goods",
    price: "$68",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",
    badge: "New",
  },
  {
    name: "Classic Leather Wallet",
    category: "Accessories",
    price: "$45",
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85",
    badge: "",
  },
  {
    name: "Soft Knit Throw",
    category: "Living",
    price: "$74",
    image:
      "https://images.unsplash.com/photo-1600369671236-e74521d4b6ad?auto=format&fit=crop&w=900&q=85",
    badge: "",
  },
  {
    name: "Scented Soy Candle",
    category: "Living",
    price: "$28",
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85",
    badge: "Popular",
  },
];

const categories = ["All products", "Home goods", "Accessories", "Living"];

export default function Product() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-stone-50 text-stone-900">
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">
                Thoughtfully made
              </p>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Our products
              </h1>
              <p className="mt-3 max-w-xl text-base leading-7 text-stone-600">
                Everyday essentials made to bring a little more beauty and ease
                to your home.
              </p>
            </div>
            <p className="text-sm text-stone-500">Showing {products.length} products</p>
          </div>

          <nav aria-label="Product categories" className="mb-8 flex gap-2 overflow-x-auto pb-2">
            {categories.map((category, index) => (
              <button
                key={category}
                type="button"
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                  index === 0
                    ? "bg-stone-900 text-white"
                    : "border border-stone-300 bg-white text-stone-700 hover:border-stone-900"
                }`}
              >
                {category}
              </button>
            ))}
          </nav>

          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article key={product.name} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200/70">
                <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {product.badge && (
                    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-stone-800 shadow-sm">
                      {product.badge}
                    </span>
                  )}
                </div>
                <div className="flex items-start justify-between gap-4 p-5">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-stone-500">
                      {product.category}
                    </p>
                    <h2 className="mt-1 text-lg font-semibold">{product.name}</h2>
                  </div>
                  <p className="pt-4 font-semibold">{product.price}</p>
                </div>
                <div className="px-5 pb-5">
                  <button
                    type="button"
                    className="w-full rounded-lg border border-stone-300 px-4 py-2.5 text-sm font-semibold text-stone-800 transition hover:border-stone-900 hover:bg-stone-900 hover:text-white"
                  >
                    View product
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
