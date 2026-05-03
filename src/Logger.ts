import { LogLevel, LoggerOptions, LogEntry } from './types';
export class Logger {
  private level: LogLevel;
  private metadata: Record<string, unknown>;
  constructor(options: LoggerOptions = {}) { this.level = options.level ?? LogLevel.INFO; this.metadata = options.metadata ?? {}; }
  debug(message: string, metadata: Record<string, unknown> = {}): void { this.log(LogLevel.DEBUG, message, metadata); }
  info(message: string, metadata: Record<string, unknown> = {}): void { this.log(LogLevel.INFO, message, metadata); }
  warn(message: string, metadata: Record<string, unknown> = {}): void { this.log(LogLevel.WARN, message, metadata); }
  error(message: string, metadata: Record<string, unknown> = {}): void { this.log(LogLevel.ERROR, message, metadata); }
  private log(level: LogLevel, message: string, metadata: Record<string, unknown>): void { if (level < this.level) return; const entry: LogEntry = { level, message, timestamp: new Date().toISOString(), metadata: { ...this.metadata, ...metadata } }; console[level === LogLevel.ERROR ? 'error' : level === LogLevel.WARN ? 'warn' : 'log'](JSON.stringify(entry)); }
}
