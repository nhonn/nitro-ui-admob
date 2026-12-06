import groovy.json.JsonSlurper
import java.util.Properties

plugins {
  id("com.android.application")
  id("org.jetbrains.kotlin.android")
  id("com.margelo.nitroui")
}

// Values in example/.env override these defaults (Google's sample AdMob app ID).
val env = Properties().apply {
  val file = rootProject.file("../.env")
  if (file.exists()) file.reader().use(::load)
}

// Compiles the .env ad unit IDs into the JS bundle before :runtime bundles it; see example/scripts/env.ts.
val nitroConfig = JsonSlurper().parse(file("${extra["nitroUIConfigDirectory"]}/packages.json")) as Map<*, *>
val generateEnv = tasks.register<Exec>("generateEnv") {
  commandLine(nitroConfig["bun"], rootProject.file("../scripts/env.ts"))
}
project(":runtime").tasks.matching { it.name.startsWith("bundle") && it.name.endsWith("JavaScript") }.configureEach {
  dependsOn(generateEnv)
}

android {
  namespace = "com.example.example"
  compileSdk = 36
  ndkVersion = "29.0.14206865"
  defaultConfig {
    applicationId = "com.example.example"
    minSdk = 26
    targetSdk = 36
    versionCode = 1
    versionName = "1.0"
    manifestPlaceholders["admobAppId"] = env.getProperty("ADMOB_ANDROID_APP_ID", "ca-app-pub-3940256099942544~3347511713")
  }
  signingConfigs {
    getByName("debug") {
      storeFile = file("debug.keystore")
      storePassword = "android"
      keyAlias = "androiddebugkey"
      keyPassword = "android"
    }
  }
  buildTypes {
    getByName("debug") {
      signingConfig = signingConfigs.getByName("debug")
    }
    getByName("release") {
      isMinifyEnabled = true
      isShrinkResources = true
      proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"))
      // Caution! In production, you need to generate your own keystore file.
      // See https://developer.android.com/studio/publish/app-signing.
      signingConfig = signingConfigs.getByName("debug")
    }
  }
}

dependencies {
  val runtime = project(":runtime")
  implementation(runtime)
}
