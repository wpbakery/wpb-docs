---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# vc_get_settings_locale

Filters the array of localized strings used by the WPBakery settings page JavaScript. These strings are localized via `wp_localize_script()` as the `i18nLocaleSettings` object and include confirmation messages, button labels, and status text.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$locale` | `array` | An associative array of locale strings for the settings page (e.g., `'loading' => 'Loading'`, `'save' => 'Save changes'`, `'saved' => 'Design Options successfully saved.'`). |

:::note Changed in 9.0
The `saving` key (`'Saving...'`) was replaced by `loading` (`'Loading'`). A callback that sets `$locale['saving']` no longer changes any text, and `i18nLocaleSettings.saving` is undefined in JavaScript. Use the `loading` key instead.
:::

## Usage

```php
add_filter( 'vc_get_settings_locale', 'wpb_customize_settings_strings' );

function wpb_customize_settings_strings( $locale ) {
    $locale['saved'] = 'Your settings have been saved successfully!';
    return $locale;
}
```

## Source

File: `include/classes/settings/class-vc-settings.php`
