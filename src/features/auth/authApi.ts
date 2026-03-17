import type { ApiSuccessResponse } from '../../interfaces/api.interface';
import type { AuthResponse, LoginPayload } from '../../interfaces/auth.interface';
import apiClient from '../../services/apiClient';

const login = async (
  payload: LoginPayload
): Promise<ApiSuccessResponse<AuthResponse>> => {
  const response = await apiClient.post<ApiSuccessResponse<AuthResponse>>(
    '/auth/login',
    payload
  );
  return response.data;
};

export { login };

