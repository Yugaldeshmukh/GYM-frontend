import type { ApiSuccessResponse } from '../../interfaces/api.interface';
import type { ReportsOverview } from '../../interfaces/dashboard.interface';
import apiClient from '../../services/apiClient';

const getReportsOverview = async (): Promise<ApiSuccessResponse<ReportsOverview>> => {
  const response = await apiClient.get<ApiSuccessResponse<ReportsOverview>>('/admin/reports');
  return response.data;
};

export { getReportsOverview };
