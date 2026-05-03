# @soulagent/logger
Flexible logging library with support for multiple transports and log levels.
## Features
- Multiple log levels (debug, info, warn, error)
- Console and file transports
- Structured logging
- Timestamps and metadata
## Installation
```bash
npm install @soulagent/logger
```
## Quick Start
```typescript
import { Logger, LogLevel } from '@soulagent/logger';
const logger = new Logger({ level: LogLevel.INFO });
logger.info('Application started', { version: '1.0.0' });
logger.error('Something went wrong', error);
```
