---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# vc_settings_page_header_actions

Fires right after the title of a WPBakery settings page, inside the page header. Use it to output controls, such as buttons or links, on the right side of the title. It fires only on settings pages with the new page title (for example General settings, Role manager and Shortcode Mapper).

Available since WPBakery Page Builder 9.3.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$active_page` | Vc_Page | The active settings page. Call `$active_page->getSlug()` to get its slug, for example `vc-general`. |

## Usage

```php
<?php
add_action( 'vc_settings_page_header_actions', 'my_settings_header_button' );

function my_settings_header_button( $active_page ) {
    if ( 'vc-general' !== $active_page->getSlug() ) {
        return;
    }

    printf(
        '<a href="%s" class="vc_general vc_ui-button vc_ui-button-action">%s</a>',
        esc_url( admin_url( 'admin.php?page=my-plugin' ) ),
        esc_html__( 'My plugin settings', 'my-plugin' )
    );
}
```

## Source

File: `include/templates/pages/vc-settings/index.php`
