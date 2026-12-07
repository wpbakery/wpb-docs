---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# wpb_design_options_subsections

Filters the sub-sections listed under Design settings in the WPBakery admin navigation. Each sub-section is a separate settings page. Use this to add, remove, or reorder the sub-sections visible to the current user.

The default value includes Skin Builder (`vc-color`) and Color presets (`vc-color-picker`). Sub-sections are only shown when there are at least two of them and the main Design settings page is among them.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$subsections` | array | Settings page slug => sub-section title. |

## Usage

```php
<?php
add_filter( 'wpb_design_options_subsections', 'my_design_options_subsections' );

function my_design_options_subsections( $subsections ) {
    // Remove the Color presets sub-section.
    unset( $subsections['vc-color-picker'] );
    return $subsections;
}
```

## Source

File: `modules/design-options/class-vc-design-options-module-settings.php`
