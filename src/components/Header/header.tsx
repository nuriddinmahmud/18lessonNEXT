"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { memo } from "react";

const Header = () => {
  const path = usePathname();

  const active = (pathname: string) => {
    return path === pathname
      ? "text-green-600 border-b-2 border-green-600"
      : "text-gray-600 hover:text-green-500 hover:border-b-2 hover:border-green-300";
  };

  return (
    <header className="mb-8 shadow-sm bg-white sticky top-0 z-50">
      <div className="container mx-auto flex gap-8 justify-center h-16 items-center">
        <Link className={`uppercase font-medium px-2 pb-1 transition-colors ${active("/")}`} href={"/"}> 
          Home 
        </Link>
        <Link className={`uppercase font-medium px-2 pb-1 transition-colors ${active("/user")}`} href={"/user"}> 
          User 
        </Link>
        <Link className={`uppercase font-medium px-2 pb-1 transition-colors ${active("/product")}`} href={"/product"}> 
          Product 
        </Link>
        <Link className={`uppercase font-medium px-2 pb-1 transition-colors ${active("/food")}`} href={"/food"}> 
          Food 
        </Link>
      </div>
    </header>
  );
};

export default memo(Header);
