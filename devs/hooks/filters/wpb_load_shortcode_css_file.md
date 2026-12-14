---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# wpb_load_shortcode_css_file

Filters whether to load an individual element CSS file in the optimized CSS mode. Return `false` when your theme or plugin already provides the element styles — for example, when a compiled Skin Builder stylesheet contains them — to avoid loading the file a second time.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$load` | bool | Whether to load the file. Default `true`. |
| `$shortcode_name` | string | CSS file base name, e.g. `vc_google_maps`. The full path is `css/shortcodes/frontend/{shortcode_name}.min.css`. |

## Usage

```php
<?php
add_filter( 'wpb_load_shortcode_css_file', 'my_skip_shortcode_css', 10, 2 );

function my_skip_shortcode_css( $load, $shortcode_name ) {
    // The theme stylesheet already includes vc_row styles.
    if ( 'vc_row' === $shortcode_name ) {
        return false;
    }
    return $load;
}
```

## Source

File: `include/classes/shortcodes/core/class-wpbakeryshortcode.php`
