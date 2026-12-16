---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# wpb_settings_has_page_title

Filters whether the current WPBakery settings page shows the updated header: a breadcrumb, the page title and the header actions. Return `true` for pages that use the updated settings layout. With `false`, the page shows the classic "WPBakery Page Builder Settings" heading instead. The filter has no effect on the Welcome page.

By default it is `true` for the `vc-general`, `vc-roles`, `vc-typography`, `vc-automapper`, `vc-custom_css`, `vc-custom_js` and `vc-custom_html` pages. WPBakery also turns it on for some of its other pages through this filter.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$has_page_title` | bool | Whether to show the updated header with the breadcrumb and page title. |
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
