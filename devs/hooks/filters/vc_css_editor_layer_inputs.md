---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# vc_css_editor_layer_inputs

Filters the HTML of the four margin inputs (top, right, bottom, left) in the Design Options box of the element edit panel. Unlike [`vc_css_editor_layer_controls`](/devs/hooks/filters/vc_css_editor_layer_controls), the output has no label: the margin label, unit selector and link toggle are rendered separately.

Available since WPBakery Page Builder 9.0.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$output` | string | The HTML markup of the four directional `<input>` fields of the margin layer. |

## Usage

```php
<?php
add_filter( 'vc_css_editor_layer_inputs', 'my_custom_margin_inputs' );

function my_custom_margin_inputs( $output ) {
    // Show a hint in every margin input.
    return str_replace( 'placeholder=""', 'placeholder="0"', $output );
}
```

## Source

File: `include/params/css_editor/css_editor.php`
