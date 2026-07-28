import api from './api';

export const moodService = {
  getMoods() {
    return api.get('/moods');
  },
  saveMood(data) {
    return api.post('/moods', data);
  },
};
