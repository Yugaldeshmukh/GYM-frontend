import type { ApiSuccessResponse } from '../../interfaces/api.interface';
import type { Payment } from '../../interfaces/payment.interface';
import apiClient from '../../services/apiClient';

const getPayments = async (): Promise<ApiSuccessResponse<Payment[]>> => {
  const response = await apiClient.get<ApiSuccessResponse<Payment[]>>('/payments');
  return response.data;
};

const getPaymentsByMemberId = async (memberId: string): Promise<ApiSuccessResponse<Payment[]>> => {
  const response = await apiClient.get<ApiSuccessResponse<Payment[]>>(`/payments/member/${memberId}`);
  return response.data;
};

const createPayment = async (payload: Payment): Promise<ApiSuccessResponse<Payment>> => {
  const response = await apiClient.post<ApiSuccessResponse<Payment>>('/payments', payload);
  return response.data;
};

export { createPayment, getPayments, getPaymentsByMemberId };
