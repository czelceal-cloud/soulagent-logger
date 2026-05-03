export enum LogLevel { DEBUG = 0, INFO = 1, WARN = 2, ERROR = 3 }
export interface LoggerOptions { level?: LogLevel; metadata?: Record<string, unknown>; }
export interface LogEntry { level: LogLevel; message: string; timestamp: string; metadata?: Record<string, unknown>; }
