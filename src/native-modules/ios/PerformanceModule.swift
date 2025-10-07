import Foundation

@objc(PerformanceModule)
class PerformanceModule: NSObject {
  
  @objc
  func measureRenderTime(_ componentName: String, resolver: @escaping RCTPromiseResolveBlock, rejecter: @escaping RCTPromiseRejectBlock) {
    let startTime = CFAbsoluteTimeGetCurrent()
    DispatchQueue.main.asyncAfter(deadline: .now() + 0.016) {
      let renderTime = (CFAbsoluteTimeGetCurrent() - startTime) * 1000
      resolver(renderTime)
    }
  }
  
  @objc
  func getMemoryUsage(_ resolver: @escaping RCTPromiseResolveBlock, rejecter: @escaping RCTPromiseRejectBlock) {
    var info = mach_task_basic_info()
    var count = mach_msg_type_number_t(MemoryLayout<mach_task_basic_info>.size) / 4
    
    let result = withUnsafeMutablePointer(to: &info) {
      $0.withMemoryRebound(to: integer_t.self, capacity: 1) {
        task_info(mach_task_self_, task_flavor_t(MACH_TASK_BASIC_INFO), $0, &count)
      }
    }
    
    if result == KERN_SUCCESS {
      let used = Double(info.resident_size) / 1024 / 1024
      let total = Double(ProcessInfo.processInfo.physicalMemory) / 1024 / 1024
      resolver(["used": used, "total": total])
    } else {
      rejecter("MEMORY_ERROR", "Failed to get memory info", nil)
    }
  }
  
  @objc
  func clearCache(_ resolver: @escaping RCTPromiseResolveBlock, rejecter: @escaping RCTPromiseRejectBlock) {
    URLCache.shared.removeAllCachedResponses()
    resolver(true)
  }
  
  @objc
  static func requiresMainQueueSetup() -> Bool {
    return false
  }
}

