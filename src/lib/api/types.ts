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
export type PaginatedData<T> = {
  result: T[];
  rowCount: number;
};

export type PaginationParams = { limit: number; offset: number };

export type SortParams = { sortBy: `${string}.${'asc' | 'desc'}` };
export type Filters<T> = Partial<T & PaginationParams & SortParams>;
