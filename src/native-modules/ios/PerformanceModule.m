#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(PerformanceModule, NSObject)

RCT_EXTERN_METHOD(measureRenderTime:(NSString *)componentName
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(getMemoryUsage:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(clearCache:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

@end

