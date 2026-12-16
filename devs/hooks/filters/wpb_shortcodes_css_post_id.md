---
sidebar_class_name: hidden-sidebar-item
hide_table_of_contents: true
---

# wpb_shortcodes_css_post_id

Filters the post whose element CSS is loaded on the current page. WPBakery stores per-element CSS against a post and loads it in `addShortcodesCss()`. On singular pages the post ID is detected automatically; on non-singular pages (archive pages, the WooCommerce shop page, and similar) no ID is detected and the CSS is skipped. Return a post ID here to load the CSS for that post on any page type.

## Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `$id` | int\|null | Post ID, or `null` when the current page is not a single post. |

## Usage

```php
<?php
add_filter( 'wpb_shortcodes_css_post_id', 'my_archive_shortcodes_css_post_id' );

function my_archive_shortcodes_css_post_id( $id ) {
    // Load element CSS from the designated archive page on the blog index.
    if ( ! $id && is_home() ) {
        return (int) get_option( 'page_for_posts' );
    }
    return $id;
}
```

## Source

File: `include/classes/core/class-vc-base.php`
