---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# vc_css_editor_layer_inputs

Filters the HTML output of the directional input fields for a specific layer in the CSS Editor (Design Options) onion layout. The inputs represent the top, right, bottom, and left values for the layer.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$output` | `string` | The HTML markup containing the four directional text input fields (top, right, bottom, left) for the layer. |

## Usage

```php
<?php
add_filter( 'vc_css_editor_layer_inputs', 'my_custom_layer_inputs' );

function my_custom_layer_inputs( $output ) {
    // Add a hint after the input fields
    $output .= '<span class="description">Enter values in pixels.</span>';
    return $output;
}
```

## Source

File: `include/params/css_editor/css_editor.php`
