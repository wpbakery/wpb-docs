---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# wpb_settings_page_title

Filters the title shown below the breadcrumb on a WPBakery settings page. Use this to override the default title for a specific settings page.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$page_title` | string | The page title. Default is the value returned by `$active_page->getTitle()`. |
| `$active_page` | `Vc_Page` | The current settings page object. |

## Usage

```php
<?php
add_filter( 'wpb_settings_page_title', 'my_settings_page_title', 10, 2 );

function my_settings_page_title( $page_title, $active_page ) {
    if ( 'my-plugin-settings' === $active_page->getSlug() ) {
        return __( 'My Plugin Settings', 'my-plugin' );
    }
    return $page_title;
}
```

## Source

File: `include/templates/pages/vc-settings/index.php`
