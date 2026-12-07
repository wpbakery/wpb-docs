---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# wpb_settings_has_page_title

Filters whether the current WPBakery settings page should display a title and breadcrumb below the navigation bar. Return `true` for pages that use the updated settings layout, or `false` to suppress the title area.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$has_page_title` | bool | Whether to show the page title and breadcrumb. |
| `$active_page` | `Vc_Page` | The current settings page object. |

## Usage

```php
<?php
add_filter( 'wpb_settings_has_page_title', 'my_settings_has_page_title', 10, 2 );

function my_settings_has_page_title( $has_page_title, $active_page ) {
    if ( 'my-plugin-settings' === $active_page->getSlug() ) {
        return true;
    }
    return $has_page_title;
}
```

## Source

File: `include/templates/pages/vc-settings/index.php`
