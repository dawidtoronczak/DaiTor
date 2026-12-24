plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

dependencies {
    implementation("androidx.webkit:webkit:1.12.1")
}

android {
    namespace = "org.daitor.syntax"
    compileSdk = 35

    defaultConfig {
        applicationId = "org.daitor.syntax"
        minSdk = 24
        targetSdk = 35
        versionCode = providers.environmentVariable("SYNTAX_VERSION_CODE").orElse("1").get().toInt()
        versionName = providers.environmentVariable("SYNTAX_VERSION_NAME").orElse("0.3.0-dev").get()
    }

    buildTypes {
        debug {
            applicationIdSuffix = ".debug"
            versionNameSuffix = "-debug"
        }
        release {
            isMinifyEnabled = false
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
}
