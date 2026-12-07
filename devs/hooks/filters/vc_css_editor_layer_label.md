---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# vc_css_editor_layer_label

Filters the HTML label markup for a design options layer in the CSS Editor (Design Options) onion layout. Use this filter to change or extend the label displayed above the margin, border, or padding input controls.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$output` | string | The HTML markup for the layer label. |
| `$name` | string | The layer name: `margin`, `border`, or `padding`. |

## Usage

```php
<?php
add_filter( 'vc_css_editor_layer_label', 'my_custom_layer_label', 10, 2 );

function my_custom_layer_label( $output, $name ) {
    if ( 'padding' === $name ) {
        $output .= ' <span class="vc_description">Inner spacing</span>';
    }
    return $output;
}
```

## Source

File: `include/params/css_editor/css_editor.php`
