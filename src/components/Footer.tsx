import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative mt-2 flex justify-center bg-surface px-4 py-9 sm:px-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center gap-6 sm:flex-row sm:gap-3">      
        <div className="flex justify-center gap-5 sm:px-5">
          <a href="https://www.linkedin.com/in/tail-chang-0013aa368/" target="_blank" rel="noopener noreferrer">
            <Image 
              src="/linkedin.svg"
              alt="Linkedin"
              width={25}
              height={25}
              className="transition duration-200 hover:scale-110"
            />
          </a>
          <a href="https://github.com/Tail42" target="_blank" rel="noopener noreferrer">
            <Image 
              src="/github.svg"
              alt="Github"
              width={25}
              height={25}
              className="transition duration-200 hover:scale-110"
            />
          </a>
          <a 
            href="mailto:changtail42@gmail.com" 
            aria-label="Email"
          >
            <Image 
              src="/email.svg"
              alt=""
              width={25}
              height={25}
              className="transition duration-200 hover:scale-110"
            />
          </a>
        </div>
        <div className="h-px w-20 bg-ink/20 sm:mx-3 sm:h-20 sm:w-px" />
        <div className="flex flex-col items-center text-center text-sm leading-7 text-ink/70 sm:items-start sm:px-5 sm:text-left">
          <Link href="/" className="transition hover:text-ink"> 隱私權政策 </Link>
          <Link href="/" className="transition hover:text-ink"> 輔助創作聲明 </Link>
          <p className="my-1">Copyright © 2026 IhaveaTail</p>
        </div>
      </div>
      
    </footer>
  );

}
