export interface ApiSuccessResponse<T> {
  data: T;
  message: string;
  success: true;
}

export interface ApiErrorResponse {
  message: string;
  success: false;
}
