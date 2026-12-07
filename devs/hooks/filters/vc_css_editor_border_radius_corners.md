---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# vc_css_editor_border_radius_corners

Filters the set of corner inputs rendered in the border radius box of the CSS Editor (Design Options). By default, all four corners are included. Use this filter to add, remove, or reorder the corner inputs, or to change which CSS property each input controls.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$corners` | array | Associative array mapping corner keys to CSS property names. Default keys: `top_left`, `top_right`, `bottom_right`, `bottom_left`. Each value is the CSS property the input sets (e.g. `border-top-left-radius`). |

## Usage

```php
<?php
add_filter( 'vc_css_editor_border_radius_corners', 'my_border_radius_corners' );

function my_border_radius_corners( $corners ) {
    // Remove the bottom corners and keep only the top two
    unset( $corners['bottom_right'] );
    unset( $corners['bottom_left'] );
    return $corners;
}
```

## Source

File: `include/params/css_editor/css_editor.php`
