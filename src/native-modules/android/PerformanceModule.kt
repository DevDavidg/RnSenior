package com.rnsenior

import android.app.ActivityManager
import android.content.Context
import android.os.Debug
import com.facebook.react.bridge.*

class PerformanceModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

  override fun getName(): String = "PerformanceModule"

  @ReactMethod
  fun measureRenderTime(componentName: String, promise: Promise) {
    val startTime = System.currentTimeMillis()
    
    Handler(Looper.getMainLooper()).postDelayed({
      val renderTime = System.currentTimeMillis() - startTime
      promise.resolve(renderTime.toDouble())
    }, 16)
  }

  @ReactMethod
  fun getMemoryUsage(promise: Promise) {
    val memoryInfo = Debug.MemoryInfo()
    Debug.getMemoryInfo(memoryInfo)
    
    val runtime = Runtime.getRuntime()
    val used = (runtime.totalMemory() - runtime.freeMemory()) / 1024.0 / 1024.0
    val total = runtime.maxMemory() / 1024.0 / 1024.0
    
    val result = Arguments.createMap()
    result.putDouble("used", used)
    result.putDouble("total", total)
    promise.resolve(result)
  }

  @ReactMethod
  fun clearCache(promise: Promise) {
    try {
      reactApplicationContext.cacheDir.deleteRecursively()
      promise.resolve(true)
    } catch (e: Exception) {
      promise.reject("CACHE_ERROR", e.message)
    }
  }
}

