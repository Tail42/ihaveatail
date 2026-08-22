import Container from "@/components/Container";

export default function Hero() {
  return (
    <section className="flex min-h-[calc(100svh-7rem)] items-center overflow-hidden py-12 text-ink sm:py-16 lg:min-h-[calc(100svh-8rem)] lg:py-24">
      <Container className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
        
        {/* 左側：大標題（加上 animate-reveal） */}
        <div className="lg:col-span-7">
          <h1 className="font-sans text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            {/* 第一段文字 */}
            <span className="inline-block animate-reveal opacity-0">
              <span className="animated-underline">Problem solving</span>
            </span>{" "}
            
            <span className="inline-block animate-reveal delay-1 opacity-0">
              and
            </span>{" "}
            
            {/* 第二段文字（延遲進場） */}
            <span className="inline-block animate-reveal delay-2 opacity-0">
              <span className="animated-underline">research</span>
            </span>{" "}
            
            <span className="inline-block animate-reveal delay-3 opacity-0">
              serve life better.
            </span>
          </h1>
        </div>

        {/* 右側：內文說明（稍微延遲後整體淡入） */}
        <div className="lg:col-span-5 lg:pl-6 animate-reveal delay-300 opacity-0">
          <p className="font-serif text-lg font-normal leading-relaxed text-ink/80 sm:text-xl lg:text-2xl lg:text-ink/90">
            Hi，我是 Tail。歡迎來到我的網站。這裡記錄我的開發經驗、學術研究過程，以及對生活的一些想法。我相信寫作能讓模糊的想法變清楚，而實作能讓知識真正成為能力。
          </p>
        </div>

      </Container>
    </section>
  );
}
// 參考網站：
// https://www.anthropic.com/
// https://www.anthropic.com/path-to-hope
// https://letters.thedankoe.com/?sort=top
// https://squidspirit.com/
// https://blog.aihao.tw/
// https://brittanychiang.com/#experience
// https://www.gangesgal.com/mypersonalblogs
// https://www.darencademy.com/
