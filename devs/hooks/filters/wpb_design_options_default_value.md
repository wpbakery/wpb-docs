---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# wpb_design_options_default_value

Filters the default Design Options values of an element, shown as placeholders in its Design Options tab in the editor. Use this to set global spacing defaults — for example, to reflect the margins and paddings defined in the Skin Builder.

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
