import type { ApiSuccessResponse } from '../../interfaces/api.interface';
import type { Attendance } from '../../interfaces/attendance.interface';
import apiClient from '../../services/apiClient';

const getAttendance = async (): Promise<ApiSuccessResponse<Attendance[]>> => {
  const response = await apiClient.get<ApiSuccessResponse<Attendance[]>>('/attendance');
  return response.data;
};

const getAttendanceByMemberId = async (
  memberId: string
): Promise<ApiSuccessResponse<Attendance[]>> => {
  const response = await apiClient.get<ApiSuccessResponse<Attendance[]>>(
    `/attendance/member/${memberId}`
  );
  return response.data;
};

const checkInMember = async (memberId: string): Promise<ApiSuccessResponse<Attendance>> => {
  const response = await apiClient.post<ApiSuccessResponse<Attendance>>('/attendance/checkin', {
    memberId,
  });
  return response.data;
};

const checkOutMember = async (memberId: string): Promise<ApiSuccessResponse<Attendance>> => {
  const response = await apiClient.post<ApiSuccessResponse<Attendance>>('/attendance/checkout', {
    memberId,
  });
  return response.data;
};

export { checkInMember, checkOutMember, getAttendance, getAttendanceByMemberId };
