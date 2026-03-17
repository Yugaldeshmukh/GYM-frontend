import type { ApiSuccessResponse } from '../../interfaces/api.interface';
import type { DashboardSummary } from '../../interfaces/dashboard.interface';
import apiClient from '../../services/apiClient';

const getDashboardSummary = async (): Promise<ApiSuccessResponse<DashboardSummary>> => {
  const response = await apiClient.get<ApiSuccessResponse<DashboardSummary>>(
    '/admin/dashboard-summary'
  );
  return response.data;
};

export { getDashboardSummary };
