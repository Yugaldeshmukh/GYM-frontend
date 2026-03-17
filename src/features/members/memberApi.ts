import type { ApiSuccessResponse } from '../../interfaces/api.interface';
import type { Member, MemberFilters } from '../../interfaces/member.interface';
import apiClient from '../../services/apiClient';

const getMembers = async (filters?: MemberFilters): Promise<ApiSuccessResponse<Member[]>> => {
  const response = await apiClient.get<ApiSuccessResponse<Member[]>>('/members', {
    params: filters,
  });
  return response.data;
};

const getMemberById = async (memberId: string): Promise<ApiSuccessResponse<Member>> => {
  const response = await apiClient.get<ApiSuccessResponse<Member>>(`/members/${memberId}`);
  return response.data;
};

const createMember = async (payload: Member): Promise<ApiSuccessResponse<Member>> => {
  const response = await apiClient.post<ApiSuccessResponse<Member>>('/members', payload);
  return response.data;
};

const updateMember = async (
  memberId: string,
  payload: Partial<Member>
): Promise<ApiSuccessResponse<Member>> => {
  const response = await apiClient.put<ApiSuccessResponse<Member>>(`/members/${memberId}`, payload);
  return response.data;
};

const deleteMember = async (memberId: string): Promise<ApiSuccessResponse<null>> => {
  const response = await apiClient.delete<ApiSuccessResponse<null>>(`/members/${memberId}`);
  return response.data;
};

export { createMember, deleteMember, getMemberById, getMembers, updateMember };
