import type { ApiSuccessResponse } from '../../interfaces/api.interface';
import type { ClassSchedule } from '../../interfaces/class.interface';
import apiClient from '../../services/apiClient';

const getClasses = async (): Promise<ApiSuccessResponse<ClassSchedule[]>> => {
  const response = await apiClient.get<ApiSuccessResponse<ClassSchedule[]>>('/classes');
  return response.data;
};

const createClass = async (
  payload: ClassSchedule
): Promise<ApiSuccessResponse<ClassSchedule>> => {
  const response = await apiClient.post<ApiSuccessResponse<ClassSchedule>>('/classes', payload);
  return response.data;
};

const updateClass = async (
  classId: string,
  payload: Partial<ClassSchedule>
): Promise<ApiSuccessResponse<ClassSchedule>> => {
  const response = await apiClient.put<ApiSuccessResponse<ClassSchedule>>(`/classes/${classId}`, payload);
  return response.data;
};

const deleteClass = async (classId: string): Promise<ApiSuccessResponse<null>> => {
  const response = await apiClient.delete<ApiSuccessResponse<null>>(`/classes/${classId}`);
  return response.data;
};

export { createClass, deleteClass, getClasses, updateClass };
