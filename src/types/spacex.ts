
export interface Launch {
    flight_number: number;
    mission_name: string;
    launch_year: string;
    details: string | null;
    links: {
      mission_patch?: string;
      mission_patch_small?: string;
    };
    rocket: {
      rocket_name: string;
    };
  }