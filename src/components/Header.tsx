"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(()=> {
    // 收合時第二排導覽會讓 Header 變矮約 41px，瀏覽器的 scroll anchoring 會把 scrollY 拉回同樣距離。
    // 若收合與展開用同一個門檻，scrollY 會在門檻兩側來回跳，造成 Header 不停收合／展開。
    // 因此用兩個門檻（hysteresis），間距需大於 Header 的高度變化。
    const COLLAPSE_AT = 80;
    const EXPAND_AT = 20;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setIsScrolled((prev) => (prev ? y > EXPAND_AT : y > COLLAPSE_AT));
    };
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update(); // 重新整理時若已在頁面中段，直接套用正確狀態
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {window.removeEventListener('scroll', handleScroll)}
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-page/90 backdrop-blur-md">
      <div className="relative flex h-16 items-center justify-between px-4 sm:h-20 sm:px-6">
        <Link
          className="relative -ml-2 size-20 shrink-0 overflow-visible sm:ml-0 sm:size-28 xl:ml-5 xl:size-32"
          href="/"
        > 
          <Image 
            src="/icon.png"
            alt="I have a Tail"
            fill
            sizes="(min-width: 1280px) 128px, (min-width: 640px) 112px, 80px"
            priority    // 告訴 Next.js 這是首屏重要圖片，優先載入以優化 LCP
            className="object-contain"
          /> 
        </Link>
        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center justify-center xl:flex">
          <p 
            className={`whitespace-nowrap text-sm tracking-wide transition-all duration-300 ${
              isScrolled 
              ? 'opacity-0 pointer-events-none -translate-y-2'
              : 'opacity-100 translate-y-0'
            }`}
          >
            I have a Tail
          </p>
          <nav
            className={`absolute flex items-center gap-6 whitespace-nowrap transition-all duration-300 ${
              isScrolled
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 pointer-events-none translate-y-2'
            }`}
          >
            <NavLinks />
          </nav>
        </div>  
      
        <div className="flex items-center gap-2 sm:gap-4 xl:gap-6">
          <div className="hidden sm:block">
            <SearchButton />
          </div>
          <div className="hidden lg:block">
            <ShareButton />
          </div>
          <button className="bg-muted px-3 py-2 text-xs font-medium transition-colors hover:bg-accent active:scale-95 sm:text-sm">
            Subscribe
          </button>
          <button className="hidden bg-muted px-3 py-2 text-sm font-medium transition-colors hover:bg-accent active:scale-95 md:block">
            Sign in
          </button>
        </div>
      </div>

      {/* 手機與平板保留固定導覽，避免捲動後失去頁面入口。 */}
      <nav className="flex items-center justify-center gap-7 border-t border-ink/10 px-4 py-2.5 xl:hidden">
        <NavLinks />
      </nav>

      {/* 大螢幕捲動後，導覽移到 Header 中央。 */}
      <div
        className={`hidden overflow-hidden border-t border-ink/10 transition-all duration-300 xl:block ${
          isScrolled ? 'max-h-0 py-0 opacity-0' : 'max-h-12 py-2 opacity-100'
        }`}
      >
        <nav className="flex justify-center items-center gap-8">
          <NavLinks />
        </nav>
      </div>

    </header>
    
  );
}

function NavLinks() {
  return (
    <>
      <Link href="/" className="text-sm font-medium text-ink hover:text-accent transition-colors">
        Home
      </Link>
      <Link href="/article" className="text-sm font-medium text-ink hover:text-accent transition-colors">
        Articles
      </Link>
      <Link href="/article" className="text-sm font-medium text-ink hover:text-accent transition-colors">
        AI tech
      </Link>
    </>
  );
}

function SearchButton() {
  return (
      <button 
        type="button"
        aria-label="搜尋"
        className="p-1 rounded text-gray-600 hover:bg-surface  hover:scale-110 active:scale-95  duration-200"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
        </svg>
      </button>
  );
}

function ShareButton() {
  return (
      <button 
        type="button"
        aria-label="分享"
        className="p-1 rounded text-gray-600  hover:scale-120 active:scale-95  duration-200"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z" />
        </svg>
      </button>
  )
}
