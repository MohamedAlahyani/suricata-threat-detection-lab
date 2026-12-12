"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, Contrast, Menu, Search, X } from "lucide-react";
import { groups, hrefFor, navigation, routes, supportingRoutes } from "@/data/navigation";
import { searchEntries, type SearchEntry } from "@/lib/search";

const primary = navigation.filter(({ slug }) => ["implementation", "architecture", "results"].includes(slug));

function Brand() {
  return <Link href="/" className="brand">
    <span className="brand-mark" aria-hidden><i /><i /><i /></span>
    <span>Suricata<small>Technical report</small></span>
  </Link>;
}

function Navigation({ slug, close }: { slug: string; close?: () => void }) {
  return <nav aria-label="Report navigation" className="side-nav">
    {groups.map((group) => <div key={group.title} className="nav-group">
      <p>{group.title}</p>
      {group.items.map((item) => <Link key={item.slug} href={hrefFor(item.slug)} aria-current={slug === item.slug ? "page" : undefined} onClick={close}>
        {item.label}<ArrowUpRight size={15} aria-hidden />
      </Link>)}
    </div>)}
  </nav>;
}

export function Chrome({ children, searchIndex }: { children: React.ReactNode; searchIndex: SearchEntry[] }) {
  const pathname = usePathname();
  const slug = pathname.split("/")[1] || "";
  const search = useRef<HTMLDialogElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const scrollBar = useRef<HTMLSpanElement>(null);
  const [query, setQuery] = useState("");
  const current = navigation.findIndex((entry) => entry.slug === slug);
  const chapter = routes.find((entry) => entry.slug === slug);
  const previous = navigation[current - 1];
  const next = navigation[current + 1];
  const searchResults = searchEntries(searchIndex, query);
  const detailTitle = pathname.split("/").filter(Boolean).length > 1
    ? searchIndex.find(({ href }) => href === pathname)?.title
    : undefined;

  useEffect(() => {
    const savedLight = localStorage.getItem("lab28-theme") === "light";
    document.documentElement.dataset.theme = savedLight ? "light" : "dark";
  }, []);

  useEffect(() => {
    function keyboard(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!search.current?.open && !drawer.current?.open) search.current?.showModal();
      }
    }
    function updateProgress() {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollBar.current) scrollBar.current.style.transform = "scaleX(" + (total > 0 ? Math.min(1, window.scrollY / total) : 0) + ")";
    }
    document.addEventListener("keydown", keyboard);
    window.addEventListener("scroll", updateProgress, { passive: true });
    const resize = new ResizeObserver(updateProgress);
    resize.observe(document.body);
    updateProgress();
    return () => {
      document.removeEventListener("keydown", keyboard);
      window.removeEventListener("scroll", updateProgress);
      resize.disconnect();
    };
  }, [pathname]);

  function toggleTheme() {
    const nextLight = document.documentElement.dataset.theme !== "light";
    document.documentElement.dataset.theme = nextLight ? "light" : "dark";
    localStorage.setItem("lab28-theme", nextLight ? "light" : "dark");
  }

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="topbar">
      <div className="top-inner">
        <Brand />
        <nav className="primary-nav" aria-label="Report navigation">
          {primary.map((item) => <Link key={item.slug} href={hrefFor(item.slug)}
            aria-current={slug === item.slug ? "page" : undefined}>{item.label}</Link>)}
        </nav>
        <div className="header-controls">
          <button type="button" className="search-trigger" aria-label="Search report" onClick={() => search.current?.showModal()}>
            <Search size={17} aria-hidden /><kbd>Ctrl K</kbd>
          </button>
          <button type="button" className="icon-btn theme-toggle" onClick={toggleTheme} aria-label="Toggle color theme"><Contrast size={18} aria-hidden /></button>
          <button type="button" className="icon-btn menu-trigger" onClick={() => drawer.current?.showModal()} aria-label="Open report menu">
            <span>Contents</span><Menu size={18} aria-hidden />
          </button>
        </div>
      </div>
      <span className="scroll-progress" ref={scrollBar} aria-hidden />
    </header>

    <dialog ref={drawer} className="drawer" aria-label="Report menu">
      <div className="dialog-head"><h2>Contents</h2><button type="button" className="icon-btn" aria-label="Close menu" onClick={() => drawer.current?.close()}><X size={20} aria-hidden /></button></div>
      <Navigation slug={slug} close={() => drawer.current?.close()} />
    </dialog>
    <dialog ref={search} className="search-dialog" aria-label="Search report">
      <div className="dialog-head">
        <Search size={19} aria-hidden />
        <input aria-label="Search documentation" placeholder="Search pages and experiments" value={query} onChange={(event) => setQuery(event.target.value)} />
        <button type="button" className="icon-btn" aria-label="Close search" onClick={() => search.current?.close()}><X size={20} /></button>
      </div>
      <div className="search-results">
        {searchResults.length === 0 && <p role="status">No matching report sections.</p>}
        {searchResults.map((entry) => <Link key={entry.href} href={entry.href} onClick={() => { search.current?.close(); setQuery(""); }}>
          <strong>{entry.title}</strong><small>{entry.description}</small>
        </Link>)}
      </div>
    </dialog>

    {slug === "presentation" ? <main id="main">{children}</main> : <div className="site-shell">
      <main id="main" className={"page-main" + (slug === "" ? " home-main" : "")}>
        {slug !== "" && <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Overview</Link><ChevronRight size={13} aria-hidden />
          {detailTitle ? <><Link href={hrefFor(slug)}>{chapter?.label}</Link><ChevronRight size={13} aria-hidden /><span aria-current="page">{detailTitle}</span></>
            : <span aria-current="page">{chapter?.label ?? "Report"}</span>}
        </nav>}
        {children}
        {current >= 0 && <nav className="pager" aria-label="Previous and next pages">
          {previous && <Link href={hrefFor(previous.slug)}><ArrowLeft size={17} />{previous.label}</Link>}
          {next && <Link href={hrefFor(next.slug)}>{next.label}<ArrowRight size={17} /></Link>}
        </nav>}
        <footer className="footer"><Brand /><span>Mohamed Alahyani · Mouad Hassari</span>
          <div>{supportingRoutes.map(({ slug, label }) => <Link key={slug} href={hrefFor(slug)}>{label} <ArrowUpRight size={15} aria-hidden /></Link>)}</div>
        </footer>
      </main>
    </div>}
  </>;
}

export function Contents({ sections }: { sections: { id: string; title: string }[] }) {
  const [active, setActive] = useState(sections[0]?.id);
  useEffect(() => {
    function update() {
      const visible = sections.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 150);
      setActive(visible.at(-1)?.id ?? sections[0]?.id);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [sections]);
  return <aside className="contents"><nav aria-label="On this page">
    <p>On this page <ArrowDown size={13} aria-hidden /></p>
    {sections.map((section) => <a key={section.id} href={"#" + section.id} aria-current={active === section.id ? "location" : undefined}>{section.title}</a>)}
  </nav></aside>;
}
