---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# wpb_design_options_subsections

Filters the sub-sections listed under Design settings in the WPBakery admin navigation. Each sub-section is a separate settings page. Use this to add, remove, or reorder the sub-sections.

The default value includes Skin Builder (`vc-color`) and Color presets (`vc-color-picker`). After the filter runs, only slugs of registered settings tabs that the current user can access are kept. Sub-sections are only shown when at least two remain and Skin Builder (`vc-color`) is among them; otherwise every page is shown as a standalone item in the navigation.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$subsections` | array | Settings page slug => sub-section title. |

## Usage

```php
<?php
add_filter( 'wpb_design_options_subsections', 'my_design_options_subsections' );

function my_design_options_subsections( $subsections ) {
    // List Color presets before Skin Builder.
    return array_merge(
        [ 'vc-color-picker' => $subsections['vc-color-picker'] ],
        $subsections
    );
}
```

## Source

File: `modules/design-options/class-vc-design-options-module-settings.php`
