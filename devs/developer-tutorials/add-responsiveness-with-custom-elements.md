---
id: add-responsiveness-with-custom-elements
title: Add responsiveness with custom elements
sidebar_label: Add responsiveness with custom elements
sidebar_position: 32
hide_table_of_contents: true
slug: /developer-tutorials/add-responsiveness-with-custom-elements
---

# Add responsiveness with custom elements

*(Available from WPBakery Page Builder 9.3)*

You can make your custom elements responsive by enabling responsiveness for each element attribute that needs it.

:::info
For the params of custom elements, responsiveness currently works only through **CSS selectors** that you specify in the element configuration. A responsive value can change the CSS of your element. It can't change its HTML or HTML attributes, for example show a different text or use a different link URL on mobile.
:::

## How it works

To make a param responsive:

1. Add `'responsive' => true` to the param `settings`. The param gets a device switch in the edit element window. Please note that not all param types support this setting. You can check if your param type supports it on the [page](/devs/category/params) of the corresponding param.
2. Add `selectors` to the same `settings`. They describe the CSS that the param value is used in.
3. Output the [wrapper class](#output-the-wrapper-class-required) in your element. WPBakery writes the CSS for this class, so without it the param has no effect.

## Basic example

This element has one param that controls its height. Copy the code to your plugin or to the `functions.php` file of your theme:

```php
add_action( 'vc_before_init', function () {
    // 1. Map the element.
    // See https://kb.wpbakery.com/devs/inner-api/wpb_map/ for all possible wpb_map parameters.
    wpb_map([
        'name'        => __( 'Responsive Box', 'dev-example' ),
        'base'        => 'responsive_box',
        'category'    => __( 'Test Elements', 'dev-example' ),
        'description' => __( 'Box with responsive height', 'dev-example' ),
        'params'      => [
            [
                'type'       => 'number',
                'heading'    => __( 'Height', 'dev-example' ),
                'param_name' => 'height',
                'settings'   => [
                    // Adds the device switch to the param.
                    'responsive' => true,
                    // CSS that the param value is used in.
                    'selectors'  => [
                        'height: {{VALUE}}px',
                    ],
                ],
            ],
        ],
    ]);

    // 2. Add the class of the element.
    // The class name is the WPBakeryShortCode_ prefix and the "base" of the element.
    class WPBakeryShortCode_Responsive_Box extends WPBakeryShortCode {
        /**
         * 3. Output the element.
         *
         * @param array  $atts    Attributes of the element.
         * @param string $content Content of the element. Not used here.
         * @return string HTML of the element.
         */
        public function content( $atts, $content = '' ) {
            $atts = vc_map_get_attributes( $this->getShortcode(), $atts );

            // Required: adds the class that the responsive CSS is written for.
            $css_class = $this->get_element_wrapper_css_class( 'responsive-box', $atts );

            return '<div style="background: red" class="' . esc_attr( $css_class ) . '">Change my height for each device</div>';
        }
    }
} );
```

If a user sets the height to `300` on desktop, `200` on **Tablet vertical** and `100` on **Mobile vertical**, WPBakery prints CSS like this:

```css
.wpb_selectors_15a5e59031 { height: 300px; }
@media (max-width: 1023px) { .wpb_selectors_15a5e59031 { height: 200px; } }
@media (max-width: 639px) { .wpb_selectors_15a5e59031 { height: 100px; } }
```

A device without its own value uses the value of the next larger device. The widths in the media queries come from the breakpoints in the WPBakery settings.

## Output the wrapper class (required)

WPBakery generates a unique class for the element, such as `wpb_selectors_15a5e59031`, and writes the responsive CSS for it. You must output this class on the wrapper of your element. **Otherwise the params of your element are not responsive.**

We recommend extending the `WPBakeryShortCode` class and using its `get_element_wrapper_css_class()` method, as in the [basic example](#basic-example). If your element is rendered by a function registered with `add_shortcode()`, apply the [`vc_shortcodes_css_class`](/devs/hooks/filters/vc_shortcodes_css_class) filter instead. Pass all three arguments: your class, the shortcode tag and the attributes.

```php
$css_class = apply_filters( 'vc_shortcodes_css_class', 'responsive-box', 'responsive_box', $atts );
```

## Placeholders

A placeholder is a name in double curly braces that WPBakery replaces with the param value. Write the names in upper case and don't put spaces inside the braces. A declaration with a placeholder written any other way, for example `{{value}}`, is skipped.

| Placeholder | Param type | Replaced with |
|-------------|------------|---------------|
| `{{VALUE}}` | All types except `linked_fields` | The saved value of the param |

If a placeholder has no value, only the declaration that uses it is skipped.

## Style tags inside the element

A declaration without a key styles the wrapper. To style something inside the element, use a CSS selector as the key:

```php
'selectors' => [
    // The wrapper itself.
    'padding: {{VALUE}}',
    // A tag inside the wrapper, with several declarations.
    '.my-title' => [
        'font-size: {{VALUE}}',
        'line-height: 1.2',
    ],
    // "&" stands for the wrapper.
    '&:hover .my-title' => 'letter-spacing: {{VALUE}}',
],
```

You don't need to add the wrapper class to the selectors. WPBakery limits each of them to the current element, so other elements on the page are not affected.

## Good to know

* **Default values print no CSS.** CSS is built only from values saved in the shortcode, and WPBakery doesn't save a param left at its default `value`. If your element attribute doesn't work correctly with its default value, put the default styles in your stylesheet or add `'save_always' => true` to the param.
* **Some values are ignored for security.** A value is skipped if it contains quotes, `;`, `{`, `}`, `<`, `>`, a backslash, a line break, a CSS comment or an unclosed bracket.
* **The `content` param can't be responsive.** The `responsive` setting doesn't work for it.
