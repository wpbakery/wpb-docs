---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# wpb_design_settings_use_custom_css

Filters whether WPBakery enqueues its custom layout stylesheet on the front end. By default the stylesheet is enqueued when any spacing or breakpoint setting in Design settings differs from its default value. Use this to force the stylesheet on or off regardless of the saved settings.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$use_custom_css` | bool | `true` when layout settings differ from their defaults, `false` otherwise. |

## Usage

```php
<?php
add_filter( 'wpb_design_settings_use_custom_css', 'my_use_custom_css' );

function my_use_custom_css( $use_custom_css ) {
    // Always enqueue the custom layout stylesheet.
    return true;
}
```

## Source

File: `include/classes/settings/class-wpb-design-settings.php`
