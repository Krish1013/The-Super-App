/**
 * 8 categories as specified in the requirements
 * Each has a searchQuery for OMDB API search
 */

export const CATEGORIES = [
  {
    id: 'action',
    name: 'Action',
    color: '#FF6B00',
    searchQuery: 'action',
    image: 'https://image.tmdb.org/t/p/w300/pFlaoHTZeyNkG83vxsAJiGzfSsa.jpg',
  },
  {
    id: 'comedy',
    name: 'Comedy',
    color: '#FFD700',
    searchQuery: 'comedy',
    image: 'https://image.tmdb.org/t/p/w300/qJ2tW6WMUDux911BytUEMWGnE56.jpg',
  },
  {
    id: 'drama',
    name: 'Drama',
    color: '#B388FF',
    searchQuery: 'drama',
    image: 'https://image.tmdb.org/t/p/w300/6CoRTJTmijhBLJTUNoVSUNxZMEI.jpg',
  },
  {
    id: 'music',
    name: 'Music',
    color: '#FF4081',
    searchQuery: 'music',
    image: 'https://image.tmdb.org/t/p/w300/velWPhVMQeQKcxggNEU8YmIo52R.jpg',
  },
  {
    id: 'sports',
    name: 'Sports',
    color: '#4CAF50',
    searchQuery: 'sports',
    image: 'https://image.tmdb.org/t/p/w300/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg',
  },
  {
    id: 'thriller',
    name: 'Thriller',
    color: '#F44336',
    searchQuery: 'thriller',
    image: 'https://image.tmdb.org/t/p/w300/9E2y5Q7WlCVNEhP5GiVTjhEhx1o.jpg',
  },
  {
    id: 'fantasy',
    name: 'Fantasy',
    color: '#E91E63',
    searchQuery: 'fantasy',
    image: 'https://image.tmdb.org/t/p/w300/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg',
  },
  {
    id: 'romance',
    name: 'Romance',
    color: '#E040FB',
    searchQuery: 'romance',
    image: 'https://image.tmdb.org/t/p/w300/bX2xnavhMYjWDoZp1VM6VnU1xwe.jpg',
  },
];

export const MIN_CATEGORIES = 3;

export default CATEGORIES;
