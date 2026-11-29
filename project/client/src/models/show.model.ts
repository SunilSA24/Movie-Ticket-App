
export interface ShowCreatePayload {
  name: string;
  date: string;
  time: string;
  movie: string;
  theatre: string;
  totalSeats: number;
  ticketPrice: number;
}

export interface ShowRecord {
  _id: string;
  name: string;
  date: string;
  time: string;
  totalSeats: number;
  ticketPrice: string;
  bookedSeats: unknown[];
  movie: {
    title: string;
  } | string;
  theatre : {
    name: string;
  } | string;
}

export interface ShowsResponse {
  success: boolean;
  message: string;
  data: ShowRecord[];
}