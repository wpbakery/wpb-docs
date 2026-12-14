---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# wpb_settings_nav_children

Filters the sub-items shown below a parent entry in the WPBakery settings navigation sidebar. Use this to nest related settings pages under a common parent item.

The value is a map of parent page slug to an array of child page slug => label pairs. When a parent slug also appears as one of its own children, that parent item remains in the top-level navigation and the child entry is used as its first sub-item (the Design settings page uses this pattern).

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$children` | array | Parent page slug => `[ child page slug => label ]`. Default `[]`. |
| `$pages` | array | All registered settings pages, slug => title. |

## Usage

```php
<?php
add_filter( 'wpb_settings_nav_children', 'my_settings_nav_children', 10, 2 );

function my_settings_nav_children( $children, $pages ) {
    // Nest two plugin pages under a parent entry.
    $children['my-plugin-parent'] = [
        'my-plugin-parent' => __( 'General', 'my-plugin' ),
        'my-plugin-advanced' => __( 'Advanced', 'my-plugin' ),
    ];
    return $children;
}
```

## Source

File: `include/templates/pages/vc-settings/index.php`
