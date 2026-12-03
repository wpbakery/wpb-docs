---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# wpb_advanced_section_elements

Filters the list of element shortcode tags that receive an Advanced settings section in the element editor. When a tag is in this list and the element has no sections of its own, WPBakery automatically attaches an Advanced section to its parameters.

Add your custom element to this list to give it an Advanced settings section. Remove a built-in element to prevent WPBakery from attaching one.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$elements` | array | An indexed array of shortcode base tags that receive an Advanced settings section. |

## Usage

```php
<?php
add_filter( 'wpb_advanced_section_elements', 'my_advanced_section_elements' );

function my_advanced_section_elements( $elements ) {
    $elements[] = 'my_custom_element';
    return $elements;
}
```

## Source

File: `include/classes/hooks/class-wpb-lean-map-hooks.php`
