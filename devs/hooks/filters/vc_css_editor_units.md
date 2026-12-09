---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# vc_css_editor_units

Filters the units offered in the unit selector of a Design Options layer (margin, border or padding) in the element edit panel.

Available since WPBakery Page Builder 9.0.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$units` | array | The units shown in the selector. Default for margin and padding: `px`, `%`, `em`, `rem`, `vw`, `vh` and `all`. Default for border: `px`, `em`, `rem` and `all`. `all` lets the user type a value with any unit. |
| `$name` | string | The layer the selector belongs to: `margin`, `border` or `padding`. |

## Usage

```php
<?php
add_filter( 'vc_css_editor_units', 'my_design_options_units', 10, 2 );

function my_design_options_units( $units, $name ) {
    // Allow only px and rem for padding.
    if ( 'padding' === $name ) {
        return [ 'px', 'rem' ];
    }

    return $units;
}
```

## Source

File: `include/params/css_editor/css_editor.php`
