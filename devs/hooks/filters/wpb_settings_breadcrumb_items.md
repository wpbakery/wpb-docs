---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# wpb_settings_breadcrumb_items

Filters the breadcrumb items shown at the top of a WPBakery settings page. Use this to change the breadcrumb trail for pages your plugin or theme adds to the settings navigation.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$breadcrumb_items` | array | Ordered list of breadcrumb labels. Default `[ 'WPBakery', $active_page->getTitle() ]`. |
| `$active_page` | `Vc_Page` | The current settings page object. |

## Usage

```php
<?php
add_filter( 'wpb_settings_breadcrumb_items', 'my_settings_breadcrumb', 10, 2 );

function my_settings_breadcrumb( $breadcrumb_items, $active_page ) {
    if ( 'my-plugin-settings' === $active_page->getSlug() ) {
        return [ 'WPBakery', 'My Plugin', $active_page->getTitle() ];
    }
    return $breadcrumb_items;
}
```

## Source

File: `include/templates/pages/vc-settings/index.php`
