import type {
    ShowCreatePayload,
    ShowsResponse,
} from '../models/show.model';
import { axiosInstance } from './config';

export const addShow = async (values: ShowCreatePayload) => {
    console.log(values);
    const res = await axiosInstance.post('/api/shows/add-show', values);
    return res.data;
}

export const getAllShows = async (): Promise<ShowsResponse> => {
    const res = await axiosInstance.get<ShowsResponse>('/api/shows/get-all-show');
    return res.data;
}