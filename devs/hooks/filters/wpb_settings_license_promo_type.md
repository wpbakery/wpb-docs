---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# wpb_settings_license_promo_type

Filters the type of license promotion shown in the WPBakery dashboard: the license and Support Plus banners on the What's New and License pages, and the Support Plus link that appears next to the breadcrumb on every settings page.

Use this to hide the promotion entirely, or to override which promotion is shown.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$type` | string | Promotion type. `'license'` when no license is activated, `'support-plus'` when a license is active but Support Plus is not, `''` to show no promotion. It is already `''` when Support Plus is active or the current user can't access the License tab. |

Any value other than `'license'` or `'support-plus'` is treated as `''`, so no promotion is shown.

## Usage

```php
<?php
// Hide the license promotion on all settings pages.
add_filter( 'wpb_settings_license_promo_type', '__return_empty_string' );
```

```php
<?php
// Always show the Support Plus promotion, regardless of license status.
add_filter( 'wpb_settings_license_promo_type', 'my_force_support_plus_promo' );

function my_force_support_plus_promo( $type ) {
    return 'support-plus';
}
```

## Source

File: `include/classes/settings/class-vc-settings.php`
