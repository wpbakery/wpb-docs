---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# vc_css_editor_link_toggle

Filters the HTML markup of the "Link values" toggle button in the CSS Editor (Design Options) box model. This button allows users to link or unlink the four sides of a box model layer (e.g., all four margin values at once).

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$link_toggle` | string | The HTML markup for the "Link values" toggle button, including its icon elements. |

## Usage

```php
<?php
add_filter( 'vc_css_editor_link_toggle', 'my_custom_link_toggle' );

function my_custom_link_toggle( $link_toggle ) {
    // Replace the default icon elements with a custom icon
    return '<button type="button" class="vc_css-editor-link-toggle" title="Link values" aria-label="Link values"><span class="my-link-icon"></span></button>';
}
```

## Source

File: `include/params/css_editor/css_editor.php`
