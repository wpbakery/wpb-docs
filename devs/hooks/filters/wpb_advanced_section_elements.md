---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# wpb_advanced_section_elements

Filters the list of elements whose edit panel is split into sections: General, Design Options, Parallax, Animation and Advanced. Most built-in WPBakery elements are in the list. Add the tag of your custom element to group its params the same way.

The sections are added only when the element is in the list and its `vc_map()` settings don't define their own `sections`.

Available since WPBakery Page Builder 9.0.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$elements` | array | An indexed array of element (shortcode) tags, for example `vc_row`, `vc_column`, `vc_btn` and `vc_custom_heading`. |

## Usage

```php
<?php
add_filter( 'wpb_advanced_section_elements', 'my_advanced_section_elements' );

function my_advanced_section_elements( $elements ) {
    // Group the params of a custom element into sections.
    $elements[] = 'my_custom_element';

    return $elements;
}
```

## Source

File: `include/classes/hooks/class-wpb-lean-map-hooks.php`
