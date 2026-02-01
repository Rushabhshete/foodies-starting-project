
import Link from "next/link";
import React from "react";
import logo from "@/assets/logo.png";
import style from "./main-header.module.css";
import Image from "next/image";
import MainHeaderBackground from "./main-header-background";
import NavLink from "./nav-link";

export default function MainHeader() {
  return (
    <>
    <MainHeaderBackground />
    <header className={style.header}>
      <Link href="/" className={style.logo}>
        <Image src={logo.src} alt="a plate with food on it" width={200} height={200} priority/>
        Next Level Food
      </Link>
      <nav className={style.nav}>
        <ul>
          <li>
          <NavLink href='/meals'>Browse Meals</NavLink> 
          </li>
          <li>
            <NavLink href='/community'>Foodies Community</NavLink>
          </li>
        </ul>
      </nav>
    </header>
    </>
  );
}
