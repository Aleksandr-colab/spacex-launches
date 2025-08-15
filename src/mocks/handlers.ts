
import { http, HttpResponse } from 'msw';

const mockLaunches = [
  {
    flight_number: 1,
    mission_name: 'Starlink-1',
    launch_year: '2020',
    details: 'First Starlink mission of 2020.',
    links: {
      mission_patch: 'https://example.com/patch1.png',
      mission_patch_small: 'https://example.com/patch1-small.png',
    },
    rocket: {
      rocket_name: 'Falcon 9',
    },
  },
];

export const handlers = [
  http.get('https://api.spacexdata.com/v3/launches', () => {
    return HttpResponse.json(mockLaunches);
  }),
];