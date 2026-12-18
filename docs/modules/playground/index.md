---
title: Playground Module
description: FludeX Playground — a blank-canvas runtime debug panel for Unity. Add sliders, toggles, buttons, and text fields programmatically to control your game at runtime.
head:
  - - meta
    - name: keywords
      content: Unity runtime controls, Unity debug widgets, Unity runtime sliders toggles, Unity in-game controls panel, Unity debug playground, runtime widget panel Unity
---

# Playground Module

A blank-canvas debug panel with no pre-built pages. Populate it entirely at runtime with your own pages and widgets — useful for cheats, feature flags, test actions, or any ad-hoc debug controls, without writing a custom module.

## Usage

```csharp
private void Awake()
{
    FludeX.Instance.Initialize();

    var playground = FludeX.Instance.Playground();
    if (playground == null)
        return;

    var page = new WidgetsPageDescriptor("My Controls");
    page.AddWidget(Widget.Create()
        .WithTitle("GAMEPLAY")
        .WithToggle("God Mode", () => godMode)
        .WithButton("Reload Scene", ButtonType.Accent, OnReloadPressed)
        .Build());

    playground.AddPage(page);
}
```

`Playground()` (namespace `Nakuru.Fludex`) returns `null` before FludeX is initialized and while the module is off. `FludeX.Instance.TryGetModule<FludexPlaygroundModule>` works too.

## API Reference

| Method | Description |
|---|---|
| `AddPage(pageDescriptor)` | Add a page to the Playground at runtime |
| `RemovePage(pageId)` | Remove a page by its stable string id |
| `TryGetPage(pageId, out page)` | Look up a page by id — returns `false` if not found |

See **Sample 07 – Getting Started** and **Sample 09 – Showcase** for full examples.

## Configuration

The Playground module implements `IConfigurableModule`, so a settings button (gear icon) appears in the module's app bar whenever it's active. Tap it to open a settings tray showing the module's version, author, and links to documentation, changelog, support, and reporting an issue.
