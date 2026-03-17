import type { ApiSuccessResponse } from '../../interfaces/api.interface';
import type { MembershipPlan } from '../../interfaces/plan.interface';
import apiClient from '../../services/apiClient';

const getMembershipPlans = async (): Promise<ApiSuccessResponse<MembershipPlan[]>> => {
  const response = await apiClient.get<ApiSuccessResponse<MembershipPlan[]>>('/plans');
  return response.data;
};

const getMembershipPlanById = async (planId: string): Promise<ApiSuccessResponse<MembershipPlan>> => {
  const response = await apiClient.get<ApiSuccessResponse<MembershipPlan>>(`/plans/${planId}`);
  return response.data;
};

const createMembershipPlan = async (
  payload: MembershipPlan
): Promise<ApiSuccessResponse<MembershipPlan>> => {
  const response = await apiClient.post<ApiSuccessResponse<MembershipPlan>>('/plans', payload);
  return response.data;
};

const updateMembershipPlan = async (
  planId: string,
  payload: Partial<MembershipPlan>
): Promise<ApiSuccessResponse<MembershipPlan>> => {
  const response = await apiClient.put<ApiSuccessResponse<MembershipPlan>>(`/plans/${planId}`, payload);
  return response.data;
};

const deleteMembershipPlan = async (planId: string): Promise<ApiSuccessResponse<null>> => {
  const response = await apiClient.delete<ApiSuccessResponse<null>>(`/plans/${planId}`);
  return response.data;
};

export {
  createMembershipPlan,
  deleteMembershipPlan,
  getMembershipPlanById,
  getMembershipPlans,
  updateMembershipPlan,
};
