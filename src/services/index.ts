import type { ICycleService } from './interfaces/ICycleService';
import type { IProfileService } from './interfaces/IProfileService';
import type { IReadingService } from './interfaces/IReadingService';
import type { IDeviceService } from './interfaces/IDeviceService';
import type { INotificationService } from './interfaces/INotificationService';
import type { IConsentService } from './interfaces/IConsentService';
import type { IInsightService } from './interfaces/IInsightService';
import type { ILogService } from './interfaces/ILogService';

import { MockCycleService } from './mock/MockCycleService';
import { MockProfileService } from './mock/MockProfileService';
import { MockReadingService } from './mock/MockReadingService';
import { MockDeviceService } from './mock/MockDeviceService';
import { MockNotificationService } from './mock/MockNotificationService';
import { MockConsentService } from './mock/MockConsentService';
import { MockInsightService } from './mock/MockInsightService';
import { MockLogService } from './mock/MockLogService';

import { ApiCycleService } from './api/ApiCycleService';
import { ApiProfileService } from './api/ApiProfileService';
import { ApiReadingService } from './api/ApiReadingService';
import { ApiDeviceService } from './api/ApiDeviceService';
import { ApiNotificationService } from './api/ApiNotificationService';
import { ApiConsentService } from './api/ApiConsentService';
import { ApiInsightService } from './api/ApiInsightService';
import { ApiLogService } from './api/ApiLogService';

export { USE_MOCKS } from '../config';
import { USE_MOCKS } from '../config';

function getCycleService(): ICycleService {
  return USE_MOCKS ? new MockCycleService() : new ApiCycleService();
}
function getProfileService(): IProfileService {
  return USE_MOCKS ? new MockProfileService() : new ApiProfileService();
}
function getReadingService(): IReadingService {
  return USE_MOCKS ? new MockReadingService() : new ApiReadingService();
}
function getDeviceService(): IDeviceService {
  return USE_MOCKS ? new MockDeviceService() : new ApiDeviceService();
}
function getNotificationService(): INotificationService {
  return USE_MOCKS ? new MockNotificationService() : new ApiNotificationService();
}
function getConsentService(): IConsentService {
  return USE_MOCKS ? new MockConsentService() : new ApiConsentService();
}
function getInsightService(): IInsightService {
  return USE_MOCKS ? new MockInsightService() : new ApiInsightService();
}
function getLogService(): ILogService {
  return USE_MOCKS ? new MockLogService() : new ApiLogService();
}

export const CycleService = getCycleService();
export const ProfileService = getProfileService();
export const ReadingService = getReadingService();
export const DeviceService = getDeviceService();
export const NotificationService = getNotificationService();
export const ConsentService = getConsentService();
export const InsightService = getInsightService();
export const LogService = getLogService();
