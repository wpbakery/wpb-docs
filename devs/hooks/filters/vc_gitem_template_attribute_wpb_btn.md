---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# vc_gitem_template_attribute_wpb_btn

Filters the rendered output of the Button element (`wpb_btn`) inside Grid Builder item templates. It works the same way as [`vc_gitem_template_attribute_vc_btn`](/devs/hooks/filters/vc_gitem_template_attribute_vc_btn), which covers the older `vc_btn` button.

Available since WPBakery Page Builder 9.1.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$value` | string | The button HTML. WPBakery renders the button in its own callback at priority 10, so callbacks at a later priority get the rendered button. |
| `$data` | array | An associative array containing `post` (WP_Post or stdClass object) and `data` (string with the button shortcode attributes). |

## Usage

```php
<?php
add_filter( 'vc_gitem_template_attribute_wpb_btn', 'my_custom_grid_wpb_btn', 20, 2 );

function my_custom_grid_wpb_btn( $value, $data ) {
    // Wrap the button in a custom container.
    return '<div class="my-grid-button">' . $value . '</div>';
}
```

To change the template file of the button in grid items, use [`vc_shortcode_set_template_{shortcode}`](/devs/hooks/filters/vc_shortcode_set_template_shortcode) with the tag `wpb_btn` (`vc_shortcode_set_template_wpb_btn`).

## Source

File: `include/params/vc_grid_item/attributes.php`
