import type {
    ShowCreatePayload,
    ShowsResponse,
} from '../models/show.model';
import { axiosInstance } from './config';

interface ShowTheatreById {
    theatreId: string
}

export const addShow = async (values: ShowCreatePayload): Promise<ShowsResponse> => {
    const res = await axiosInstance.post<ShowsResponse>('/api/shows/add-show', values);
    return res.data;
}

export const getAllShows = async (payLoad: ShowTheatreById): Promise<ShowsResponse> => {
    const res = await axiosInstance.post<ShowsResponse>('/api/shows/get-all-show', payLoad);
    return res.data;
}