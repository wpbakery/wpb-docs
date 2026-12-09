---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# wpb_design_options_default_value

Filters the default Design Options values of an element, shown as placeholders in its Design Options tab in the editor. Use this to change the default spacing values shown to users. WPBakery itself uses this filter to show the spacing set in Skin Builder.

The filter runs for every element and gets no element tag, so a change applies to all elements and replaces values that some elements set for themselves.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$value` | array | CSS property => value pairs used as placeholders, e.g. `[ 'margin-bottom' => '35px' ]`. |

## Usage

```php
<?php
add_filter( 'wpb_design_options_default_value', 'my_design_options_defaults' );

function my_design_options_defaults( $value ) {
    // Show the site's global section padding as a placeholder in every element's Design Options.
    $value['padding-top']    = '40px';
    $value['padding-bottom'] = '40px';
    return $value;
}
```

## Source

File: `include/classes/editors/class-vc-config-lib.php`
