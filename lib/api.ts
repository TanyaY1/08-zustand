import axios from 'axios';
import { Note, NoteDraft } from '@/types/note';

axios.defaults.baseURL = 'https://notehub-public.goit.study/api';

export const createNote = async (data: NoteDraft): Promise<Note> => {
  const response = await axios.post('/notes', data);
  return response.data;
};

export const getNoteById = async (id: string): Promise<Note> => {
  const response = await axios.get(`/notes/${id}`);
  return response.data;
};

export const deleteNote = async (id: string): Promise<Note> => {
  const response = await axios.delete(`/notes/${id}`);
  return response.data;
};