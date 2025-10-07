import { NativeModules } from 'react-native';

interface PerformanceModuleInterface {
  measureRenderTime(componentName: string): Promise<number>;
  getMemoryUsage(): Promise<{ used: number; total: number }>;
  clearCache(): Promise<boolean>;
}

const { PerformanceModule } = NativeModules;

export default {
  async measureRenderTime(componentName: string): Promise<number> {
    if (!PerformanceModule) {
      console.warn('PerformanceModule not available');
      return 0;
    }
    return PerformanceModule.measureRenderTime(componentName);
  },

  async getMemoryUsage(): Promise<{ used: number; total: number }> {
    if (!PerformanceModule) {
      console.warn('PerformanceModule not available');
      return { used: 0, total: 0 };
    }
    return PerformanceModule.getMemoryUsage();
  },

  async clearCache(): Promise<boolean> {
    if (!PerformanceModule) {
      console.warn('PerformanceModule not available');
      return false;
    }
    return PerformanceModule.clearCache();
  },
} as PerformanceModuleInterface;
