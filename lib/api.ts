import axios from 'axios';

export const createNote = async (data) => {
  const response = await axios.post('/notes', data);
  return response.data;
};