'use client';

import Link from 'next/link';
import css from './Header.module.css';

export default function Header() {
  return (
    <header className={css.header}>
      <nav className={css.nav}>
        <Link href="/">Home</Link>
        <Link href="/notes/filter/all">Notes</Link>
        <Link href="/notes/action/create">Create note</Link>
      </nav>
    </header>
  );
}