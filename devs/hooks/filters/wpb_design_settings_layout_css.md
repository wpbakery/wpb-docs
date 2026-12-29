---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# wpb_design_settings_layout_css

Filters the compiled CSS before WPBakery writes it to the layout stylesheet. The layout stylesheet contains spacing and breakpoint rules derived from Design settings, without color variables. Use this to add, remove or transform CSS declarations in that file.

After the filter runs, `wp_strip_all_tags()` is applied to the return value before the file is written.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$css` | string | Compiled CSS of the Design settings, without color variables. |

## Usage

```php
<?php
add_filter( 'wpb_design_settings_layout_css', 'my_design_settings_layout_css' );

function my_design_settings_layout_css( $css ) {
    // Append extra rules to the generated layout stylesheet.
    $css .= '.vc_row { box-sizing: border-box; }';
    return $css;
}
```

## Source

File: `include/classes/settings/class-wpb-design-settings.php`
