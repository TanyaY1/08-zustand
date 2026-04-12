import css from './LayoutNotes.module.css';
import NotesSidebar from '@/components/SidebarNotes/SidebarNotes';

export default function NotesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={css.container}>
      <aside className={css.sidebar}>
        <NotesSidebar />
      </aside>

      <div className={css.notesWrapper}>{children}</div>
    </div>
  );
}