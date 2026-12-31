---
title: Installation
description: How to install FludeX in your Unity project via UPM scoped registry. Step-by-step setup for the runtime debug panel and its modules.
head:
  - - meta
    - name: keywords
      content: FludeX installation, Unity UPM debug package, install Unity debug panel, Unity scoped registry, runtime debug tool setup Unity
---

# Installation

## From the Unity Asset Store

1. Purchase or download FludeX from the Unity Asset Store
2. Open **Package Manager → My Assets**
3. Find **FludeX** → click **Download**, then **Import**
4. App UI installs automatically as a dependency — no additional setup needed

## Dependency

FludeX depends on `com.unity.dt.app-ui` version **2.1.12**. This package is declared as a UPM dependency and installs automatically when you import FludeX — no manual step is required.

## Android on Unity 2022.3

If an Android build fails in `AppUIGameActivity.java`, follow the short fix in [Troubleshooting](/guide/troubleshooting#android-appui-gameactivity).
