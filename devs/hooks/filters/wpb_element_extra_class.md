---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# wpb_element_extra_class

Filters the extra classes of an element. These are the classes a user enters in the **Extra class name** field. Use it to add your own class to an element, even when the field is empty.

The filter runs for every element that builds its classes with the `getExtraClass()` method of `WPBakeryShortCode`.

Available since WPBakery Page Builder 9.3.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$output` | string | Extra classes separated by spaces, with a leading space when not empty. Empty string when the element has no extra class. |
| `$tag` | string | The element (shortcode) tag, for example `vc_column_text`. |
| `$atts` | array | The shortcode attributes as saved in the content. Attributes left at their default value may be missing. |

## Usage

```php
<?php
add_filter( 'wpb_element_extra_class', 'my_element_extra_class', 10, 3 );

/**
 * Add a custom class to the Text Block element.
 *
 * @param string $output Extra classes, with a leading space when not empty.
 * @param string $tag    The element (shortcode) tag.
 * @param array  $atts   The saved shortcode attributes.
 * @return string Extra classes, with a leading space when not empty.
 */
function my_element_extra_class( $output, $tag, $atts ) {
    // Add a class to every Text Block element.
    if ( 'vc_column_text' === $tag && ! vc_has_class( 'my-text-block', $output ) ) {
        $output .= ' my-text-block';
    }

    return $output;
}
```

:::note
Keep the space before your class. Elements append the returned string directly to their other classes.
:::

:::note
Some elements, such as Single Image and Progress Bar, run the filter more than once per render and pass in the classes that were already filtered. Check for your class with `vc_has_class()` before you add it, so it is not added twice.
:::

## Source

File: `include/classes/shortcodes/core/class-wpbakeryshortcode.php`
