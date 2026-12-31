---
title: Troubleshooting
description: Fix the Android build error in AppUIGameActivity.java when building a Unity 2022.3 project with FludeX and App UI.
head:
  - - meta
    - name: keywords
      content: AppUIGameActivity.java error, Unity 2022.3 Android build failed, com.unity.dt.app-ui gradle error, FludeX troubleshooting, mainTemplate.gradle exclude
---

# Troubleshooting

## Android build fails in AppUIGameActivity.java {#android-appui-gameactivity}

**Affects:** Android builds on Unity 2022.3.

The Gradle build stops with Java compile errors that point to this file:

```text
unityLibrary/src/main/java/com/unity3d/player/appui/AppUIGameActivity.java:24: error: cannot find symbol
```

### Why it happens

FludeX depends on Unity's App UI package. App UI includes an Android activity for **GameActivity**, which needs a newer Unity than 2022.3. The file is still added to the build there, and it does not compile.

### How to fix it

Tell Gradle to skip that one file.

1. Open **Edit → Project Settings → Player**, select the **Android** tab and expand **Publishing Settings**.
2. Enable **Custom Main Gradle Template**. Unity creates `Assets/Plugins/Android/mainTemplate.gradle`. If you already have this file, keep it.
3. Open the file and add this block inside `android { ... }`, for example right before `aaptOptions`:

```groovy
    sourceSets {
        main {
            java {
                exclude '**/AppUIGameActivity.java'
            }
        }
    }
```

4. Build again.

Your game keeps using Unity's standard activity, so nothing changes at runtime.

::: tip
We are working on a fix that makes this step unnecessary in an upcoming FludeX release. Keeping the block after you update does no harm.
:::
