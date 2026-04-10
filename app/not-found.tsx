import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page not found | NoteHub',
  description: 'The page you are looking for does not exist in NoteHub.',
  openGraph: {
    title: 'Page not found | NoteHub',
    description: 'The page you are looking for does not exist in NoteHub.',
    url: 'https://notehub.com/not-found',
    images: ['https://ac.goit.global/fullstack/react/notehub-og-meta.jpg'],
  },
};

export default function NotFound() {
  return <h1>Page not found</h1>;
}