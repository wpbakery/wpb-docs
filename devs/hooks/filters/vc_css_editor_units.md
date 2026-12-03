---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# vc_css_editor_units

Filters the list of CSS units offered in the unit selector dropdown of a design options (CSS Editor) layer. Use this filter to add, remove, or reorder the units available to site editors for margin, border, and padding layers.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$default_units` | string[] | The default units shown in the selector. For the `border` layer the defaults are `['px', 'em', 'rem']`; for `margin` and `padding` they are `['px', '%', 'em', 'rem', 'vw', 'vh']`. |
| `$name` | string | The layer name: `margin`, `border`, or `padding`. |

## Usage

```php
<?php
add_filter( 'vc_css_editor_units', 'my_css_editor_units', 10, 2 );

function my_css_editor_units( $units, $name ) {
    // Add 'ch' unit to the margin and padding selectors only.
    if ( 'border' !== $name ) {
        $units[] = 'ch';
    }
    return $units;
}
```

## Source

File: `include/params/css_editor/css_editor.php`
