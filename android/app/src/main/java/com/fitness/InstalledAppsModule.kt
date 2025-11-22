// android/app/src/main/java/com/fitness/InstalledAppsModule.kt
package com.fitness

import android.content.pm.ApplicationInfo
import android.content.pm.PackageManager
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.WritableArray
import com.facebook.react.bridge.WritableMap
import com.facebook.react.bridge.Arguments

class InstalledAppsModule(reactContext: ReactApplicationContext) : 
    ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "InstalledApps"
    }

    private val mainPaymentApps = mapOf(
        "com.google.android.apps.nbu.paisa.user" to "Google Pay",
        "com.phonepe.app" to "PhonePe",
        "in.amazon.mShop.android.shopping" to "Amazon",
        "net.one97.paytm" to "Paytm"
    )

    @ReactMethod
    fun getInstalledApps(promise: Promise) {
        try {
            val pm = reactApplicationContext.packageManager
            val packages = pm.getInstalledApplications(PackageManager.GET_META_DATA)
            
            val appList: WritableArray = Arguments.createArray()
            
for (packageInfo in packages) {
    packageInfo ?: continue   // skip if null

    val appData: WritableMap = Arguments.createMap()
    appData.putString("packageName", packageInfo.packageName)
    appData.putString("appName", pm.getApplicationLabel(packageInfo).toString())
    appData.putBoolean("isSystemApp", (packageInfo.flags and ApplicationInfo.FLAG_SYSTEM) != 0)

    appList.pushMap(appData)
}
            
            promise.resolve(appList)
        } catch (e: Exception) {
            promise.reject("ERROR", e.message ?: "Unknown error")
        }
    }

    @ReactMethod
    fun isAppInstalled(packageName: String, promise: Promise) {
        try {
            val pm = reactApplicationContext.packageManager
            pm.getPackageInfo(packageName, PackageManager.GET_ACTIVITIES)
            promise.resolve(true)
        } catch (e: PackageManager.NameNotFoundException) {
            promise.resolve(false)
        }
    }

    @ReactMethod
    fun getNonSystemApps(promise: Promise) {
        try {
            val pm = reactApplicationContext.packageManager
            val packages = pm.getInstalledApplications(PackageManager.GET_META_DATA)
            
            val appList: WritableArray = Arguments.createArray()
            
            for (packageInfo in packages) {
    packageInfo ?: continue

    if ((packageInfo.flags and ApplicationInfo.FLAG_SYSTEM) == 0) {
        val appData: WritableMap = Arguments.createMap()
        appData.putString("packageName", packageInfo.packageName)
        appData.putString("appName", pm.getApplicationLabel(packageInfo).toString())
        appList.pushMap(appData)
    }
}
            
            promise.resolve(appList)
        } catch (e: Exception) {
            promise.reject("ERROR", e.message ?: "Unknown error")
        }
    }

    @ReactMethod
    fun checkPaymentApp(packageName: String, promise: Promise) {
        try {
            val pm = reactApplicationContext.packageManager
            val packageInfo = pm.getPackageInfo(packageName, 0)
            
            val appData: WritableMap = Arguments.createMap()
            appData.putBoolean("isInstalled", true)
            appData.putString("packageName", packageName)
            appData.putString("appName", mainPaymentApps[packageName] ?: "Unknown")
            appData.putString("versionName", packageInfo.versionName ?: "Unknown")
            
            promise.resolve(appData)
        } catch (e: PackageManager.NameNotFoundException) {
            val appData: WritableMap = Arguments.createMap()
            appData.putBoolean("isInstalled", false)
            appData.putString("packageName", packageName)
            promise.resolve(appData)
        } catch (e: Exception) {
            promise.reject("ERROR", e.message ?: "Unknown error")
        }
    }


    @ReactMethod
    fun getAppInfo(packageName: String, promise: Promise) {
        try {
            val pm = reactApplicationContext.packageManager
            val packageInfo = pm.getPackageInfo(packageName, 0)
            val appInfo = packageInfo.applicationInfo
            
            if (appInfo != null) {
                val appData: WritableMap = Arguments.createMap()
                appData.putString("packageName", packageName)
                appData.putString("appName", pm.getApplicationLabel(appInfo).toString())
                appData.putString("versionName", packageInfo.versionName ?: "Unknown")
                
                // Handle different Android versions for versionCode
                val versionCode = if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.P) {
                    packageInfo.longVersionCode.toInt()
                } else {
                    @Suppress("DEPRECATION")
                    packageInfo.versionCode
                }
                appData.putInt("versionCode", versionCode)
                appData.putBoolean("isSystemApp", (appInfo.flags and ApplicationInfo.FLAG_SYSTEM) != 0)
                
                promise.resolve(appData)
            } else {
                promise.reject("ERROR", "App info is null")
            }
        } catch (e: PackageManager.NameNotFoundException) {
            promise.reject("NOT_FOUND", "App not found")
        } catch (e: Exception) {
            promise.reject("ERROR", e.message ?: "Unknown error")
        }
    }
}