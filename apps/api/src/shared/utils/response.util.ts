export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
}

export function sendSuccess<T>(
  res: import("express").Response,
  data: T,
  message?: string,
  statusCode = 200,
): void {
  const body: ApiResponse<T> = { success: true, data };
  if (message) body.message = message;
  res.status(statusCode).json(body);
}
