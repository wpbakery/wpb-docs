---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# vc_settings_page_title_info

Filters the tooltip text shown next to the title of a WPBakery settings page. The tooltip appears only on settings pages with the new page title (for example General settings, Role manager and Shortcode Mapper), and only when the text isn't empty.

Available since WPBakery Page Builder 9.3.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$title_info` | string | The tooltip text. Empty by default. |
| `$slug` | string | The slug of the active settings page, for example `vc-general` or `vc-automapper`. |

## Usage

```php
<?php
add_filter( 'vc_settings_page_title_info', 'my_settings_title_info', 10, 2 );

function my_settings_title_info( $title_info, $slug ) {
    if ( 'vc-general' === $slug ) {
        return __( 'Changes apply to the whole site.', 'my-plugin' );
    }

    return $title_info;
}
```

## Source

File: `include/templates/pages/vc-settings/index.php`
