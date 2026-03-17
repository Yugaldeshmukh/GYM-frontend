import type { ApiSuccessResponse } from '../../interfaces/api.interface';
import type { Trainer } from '../../interfaces/trainer.interface';
import apiClient from '../../services/apiClient';

const getTrainers = async (): Promise<ApiSuccessResponse<Trainer[]>> => {
  const response = await apiClient.get<ApiSuccessResponse<Trainer[]>>('/trainers');
  return response.data;
};

const getTrainerById = async (trainerId: string): Promise<ApiSuccessResponse<Trainer>> => {
  const response = await apiClient.get<ApiSuccessResponse<Trainer>>(`/trainers/${trainerId}`);
  return response.data;
};

const createTrainer = async (payload: Trainer): Promise<ApiSuccessResponse<Trainer>> => {
  const response = await apiClient.post<ApiSuccessResponse<Trainer>>('/trainers', payload);
  return response.data;
};

const updateTrainer = async (
  trainerId: string,
  payload: Partial<Trainer>
): Promise<ApiSuccessResponse<Trainer>> => {
  const response = await apiClient.put<ApiSuccessResponse<Trainer>>(`/trainers/${trainerId}`, payload);
  return response.data;
};

const deleteTrainer = async (trainerId: string): Promise<ApiSuccessResponse<null>> => {
  const response = await apiClient.delete<ApiSuccessResponse<null>>(`/trainers/${trainerId}`);
  return response.data;
};

export { createTrainer, deleteTrainer, getTrainerById, getTrainers, updateTrainer };
