
import type { Launch } from '../types/spacex';

export const fetchLaunches2020 = async (): Promise<Launch[]> => {
  const res = await fetch('https://api.spacexdata.com/v3/launches?launch_year=2020');
  if (!res.ok) throw new Error('Failed to fetch launches');
  return res.json();
};