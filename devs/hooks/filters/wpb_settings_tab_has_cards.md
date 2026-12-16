---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# wpb_settings_tab_has_cards

Filters whether a WPBakery settings tab renders its sections as cards using the updated settings layout. Return `true` to use the card layout for a custom tab, or `false` to fall back to the classic `do_settings_sections()` output.

By default it is `true` for the `general`, `typography`, `custom_css`, `custom_js` and `custom_html` tabs. WPBakery also turns it on for some of its other tabs through this filter.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$has_cards` | bool | Whether to render the tab sections as cards. |
| `$tab` | string | The tab slug without the `vc-` prefix, e.g. `general` or `typography`. |

## Usage

```php
<?php
add_filter( 'wpb_settings_tab_has_cards', 'my_settings_tab_has_cards', 10, 2 );

function my_settings_tab_has_cards( $has_cards, $tab ) {
    if ( 'my-plugin-tab' === $tab ) {
        return true;
    }
    return $has_cards;
}
```

## Source

File: `include/templates/pages/vc-settings/tab.php`
