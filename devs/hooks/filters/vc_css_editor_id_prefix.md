---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# vc_css_editor_id_prefix

Filters the prefix used for HTML element IDs in the CSS Editor (Design Options) field. Use this hook to customize the ID prefix when multiple css_editor param instances exist on the same page or to integrate with external tools that target those IDs.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$prefix` | string | The ID prefix for the design options field IDs. |
| `$param_name` | string\|null | The `param_name` of the css_editor param, or `null` if none is set. |

## Usage

```php
<?php
add_filter( 'vc_css_editor_id_prefix', 'my_css_editor_id_prefix', 10, 2 );

function my_css_editor_id_prefix( $prefix, $param_name ) {
    if ( 'custom_design' === $param_name ) {
        return 'my-theme-css-editor-' . sanitize_html_class( $param_name );
    }
    return $prefix;
}
```

## Source

File: `include/params/css_editor/css_editor.php`
