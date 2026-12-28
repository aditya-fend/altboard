import { useEffect, useMemo, useState, type CSSProperties } from "react";

import { filterProducts, type FilterState, type Product, type SortKey } from "../data/products";

interface BoardProps {
  products: Product[];
  categories: string[];
  initial: FilterState;
}

function ProductCard({ product }: { product: Product }) {
  const accentStyle = {
    "--accent-ink": product.accent,
    "--accent-ink-dark": product.accentDark,
  } as CSSProperties;

  return (
    <article
      className="flex h-full flex-col rounded-xl border border-line bg-surface p-4 shadow-[var(--shadow-card)] transition-colors duration-150 hover:border-line-strong focus-within:border-accent"
      aria-labelledby={`product-${product.slug}-name`}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className="accent-ink grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-line bg-sunk font-mono text-xs font-bold tracking-wide"
          style={accentStyle}
          aria-hidden="true"
        >
          {product.initials}
        </span>
        <span className="inline-flex items-center rounded-full border border-line bg-sunk px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wide text-muted">
          No. {product.rank} this week
        </span>
      </div>

      <h2
        id={`product-${product.slug}-name`}
        className="mt-3 text-[17px] font-semibold leading-tight tracking-tight"
      >
        <a
          href={`/alternatives/${product.slug}/`}
          className="rounded-sm transition-colors hover:text-accent"
        >
          {product.name}
        </a>
      </h2>

      <p className="mt-1 text-[13px] leading-snug text-muted">
        Alternative to <strong className="font-semibold text-ink">{product.alternativeTo}</strong>
      </p>

      <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-ink/90">{product.tagline}</p>

      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${product.name} tags`}>
        {product.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-md border border-line px-2 py-0.5 font-mono text-[10.5px] text-muted"
          >
            {tag}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
        <span className="min-w-0 truncate font-mono text-[10.5px] uppercase tracking-wide text-muted">
          {product.category}
        </span>
        <a
          href={`/alternatives/${product.slug}/`}
          aria-label={`Compare ${product.name} with ${product.alternativeTo}`}
          className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-[13px] font-semibold shadow-[var(--shadow-card)] transition-colors hover:bg-sunk"
        >
          Compare
          <svg
            viewBox="0 0 24 24"
            width="13"
            height="13"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </a>
      </div>
    </article>
  );
}

export default function Board({ products, categories, initial }: BoardProps) {
  const [query, setQuery] = useState(initial.query);
  const [category, setCategory] = useState(initial.category);
  const [sort, setSort] = useState<SortKey>(initial.sort);
  const [hydrated, setHydrated] = useState(false);

  const visible = useMemo(
    () => filterProducts(products, { query, category, sort }),
    [products, query, category, sort],
  );

  const hasFilters = query.trim() !== "" || category !== "All" || sort !== "rank";

  // Static pages are built without a query string, so read deep links once on mount.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q") ?? "";
    const c = params.get("category") ?? "All";
    const s = params.get("sort");
    setQuery(q);
    setCategory(categories.includes(c) ? c : "All");
    setSort(s === "name" || s === "category" ? s : "rank");
    setHydrated(true);
  }, [categories]);

  // Keep the current view shareable without triggering a navigation.
  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query);
    if (category !== "All") params.set("category", category);
    if (sort !== "rank") params.set("sort", sort);
    const qs = params.toString();
    const next = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, "", next);
  }, [hydrated, query, category, sort]);

  function clearFilters() {
    setQuery("");
    setCategory("All");
    setSort("rank");
  }

  return (
    <section aria-labelledby="board-heading" className="mt-7">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="board-heading" className="text-base font-semibold tracking-tight">
          This week&apos;s board
        </h2>
        <p className="font-mono text-[11px] text-muted">
          {products.length} products · {categories.length} categories
        </p>
      </div>

      <div className="rounded-xl border border-line bg-surface p-4 shadow-[var(--shadow-card)]">
        <form
          role="search"
          aria-label="Filter products"
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_190px_170px]"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="min-w-0 sm:col-span-2 lg:col-span-1">
            <label htmlFor="board-search" className="mb-1.5 block text-xs font-medium text-muted">
              Search
            </label>
            <div className="relative">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.2-3.2" />
              </svg>
              <input
                id="board-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Product, competitor, or tag"
                autoComplete="off"
                className="h-11 w-full rounded-lg border border-line bg-surface pl-9 pr-3 text-sm text-ink placeholder:text-muted/80 hover:border-line-strong"
              />
            </div>
          </div>

          <div className="min-w-0">
            <label htmlFor="board-category" className="mb-1.5 block text-xs font-medium text-muted">
              Category
            </label>
            <select
              id="board-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm text-ink hover:border-line-strong"
            >
              <option value="All">All categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0">
            <label htmlFor="board-sort" className="mb-1.5 block text-xs font-medium text-muted">
              Sort by
            </label>
            <select
              id="board-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              className="h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm text-ink hover:border-line-strong"
            >
              <option value="rank">Weekly rank</option>
              <option value="name">Name (A–Z)</option>
              <option value="category">Category</option>
            </select>
          </div>
        </form>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
          <p role="status" aria-live="polite" className="text-xs text-muted">
            Showing <span className="font-semibold text-ink">{visible.length}</span> of{" "}
            <span className="font-semibold text-ink">{products.length}</span> products
            {category !== "All" ? ` in ${category}` : ""}
            {query.trim() ? ` for “${query.trim()}”` : ""}.
          </p>
          {hasFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex h-11 items-center rounded-lg border border-line bg-surface px-3 text-xs font-semibold transition-colors hover:bg-sunk"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      </div>

      {visible.length > 0 ? (
        <ul className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => (
            <li key={product.slug} className="min-w-0">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-5 flex flex-col items-start gap-3 rounded-xl border border-dashed border-line-strong bg-surface p-6 sm:items-center sm:py-10 sm:text-center">
          <span
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-sunk font-mono text-sm text-muted"
            aria-hidden="true"
          >
            ∅
          </span>
          <div className="max-w-md space-y-1.5">
            <h3 className="text-base font-semibold tracking-tight">No products match those filters</h3>
            <p className="text-[13px] leading-relaxed text-muted">
              Try a shorter search term or clear the filters to see all {products.length} products on the
              board.
            </p>
          </div>
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex h-11 items-center rounded-lg border border-line bg-surface px-4 text-[13px] font-semibold shadow-[var(--shadow-card)] transition-colors hover:bg-sunk"
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}
