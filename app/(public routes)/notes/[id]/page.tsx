import { getNoteById } from '@/lib/api';
import type { Metadata } from 'next';

type Props = {
  params: {
    id: string;
  };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = await getNoteById(params.id);

  return {
    title: `${note.title} | NoteHub`,
    description: note.content.slice(0, 100),
    openGraph: {
      title: note.title,
      description: note.content.slice(0, 100),
      url: `https://notehub.app/notes/${params.id}`,
      images: [
        'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
      ],
    },
  };
}

export default async function NoteDetailsPage({ params }: Props) {
  const note = await getNoteById(params.id);

  return (
    <main>
      <h1>{note.title}</h1>
      <p>{note.content}</p>
    </main>
  );
}