export interface ApiErrorDetails {
  message?: string[];
  error?: string;
  statusCode?: number;
}

export interface ApiError {
  code: string;
  message?: string;
  details?: ApiErrorDetails;
}

export interface ApiResponse<T = unknown> {
  error?: ApiError;
  data: T;
}

export interface ApiErrorResponse {
  error: ApiError;
  data: null;
}
