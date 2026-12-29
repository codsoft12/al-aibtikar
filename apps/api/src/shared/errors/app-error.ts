export interface AppErrorOptions {
  code: string;
  details?: Record<string, string[]>;
  message: string;
  statusCode: number;
}

export class AppError extends Error {
  public readonly code: string;
  public readonly details: Record<string, string[]> | undefined;
  public readonly statusCode: number;

  public constructor({ code, details, message, statusCode }: AppErrorOptions) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;
  }
}
