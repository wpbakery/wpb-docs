---
title: WPBakery MCP
sidebar_label: WPBakery MCP
sidebar_position: 1
description: Connect your WordPress website to compatible AI clients with WPBakery MCP. Learn about setup, Support Plus requirements, permissions and editing.
keywords: [WPBakery MCP]
---

# WPBakery MCP

WPBakery MCP is an official WPBakery feature that connects your WPBakery-powered WordPress website to compatible AI clients and assistant tools, including ChatGPT, Claude, and Cursor. It uses the Model Context Protocol (MCP) to let those clients create and edit content, adjust layouts and design settings, and generate custom WPBakery elements through your instructions.

WPBakery MCP is available through the separate WPBakery AI plugin. It requires an active Support Plus subscription associated with the WPBakery license activated on your website.

## Supported AI clients

- ChatGPT
- Claude, web and desktop
- Claude Code
- Codex
- Cursor
- GitHub Copilot for VS Code
- GitHub Copilot CLI
- GitHub Copilot for JetBrains
- Gemini CLI
- Google Antigravity
- n8n
- Open WebUI
- Grok

Connection steps may vary by client. Follow the instructions provided in the plugin for your chosen client.

## How to set up WPBakery MCP

1. Sign in to the WPBakery Support Portal and download the WPBakery AI plugin.
2. In WordPress, go to **Plugins > Add New > Upload Plugin**. Upload the ZIP file, install it, and activate the plugin.
3. Confirm that the website's WPBakery Page Builder license is activated and has an active Support Plus subscription.
4. Open **WPBakery Page Builder > WPBakery AI > MCP** and select your AI client.
5. Follow the client-specific connection instructions. For the hosted connection, use `https://mcp.wpbakery.com` as the MCP server address.
6. When prompted, sign in to the Support Portal account that holds the subscription. Select the subscription and choose the connection's access level.
7. Approve the connection and complete any remaining steps in your AI client.

Once connected, give your AI client instructions describing what you want to create or change.

![WPBakery MCP server settings with the server URL and ChatGPT connector instructions](/img/screenshots/wpbakery-mcp-setup.png)

## What you can do with WPBakery MCP installed

Depending on the connection's access level and WordPress user permissions, you can:

- Edit text, images, buttons, and other WPBakery content.
- Create pages, posts, and supported custom post types.
- Add, remove, and rearrange elements.
- Adjust Design Options and responsive settings.
- Build layouts from written descriptions or reference images supported by your AI client.
- Add or modify custom HTML, CSS, and JavaScript where permitted.
- Generate custom WPBakery elements.

WPBakery MCP is designed to prioritize elements already available on your website, including WPBakery's default elements and elements supplied by your theme, add-ons, or existing custom code.

## Generated custom elements

If existing elements cannot provide the requested functionality, a connection with Full access and sufficient WordPress permissions can generate a custom element. Generated elements appear in the plugin's Custom elements screen and the WPBakery Add Element window.

**Important:** Generated custom elements depend on the WPBakery AI plugin. If you deactivate or delete that plugin, those elements stop displaying on pages where they are used.

## Example instructions

> Create a new draft landing page for a photography business with a hero section, gallery, testimonials, and contact button. Use existing WPBakery elements and Design Options wherever possible.

![Example instruction in ChatGPT asking WPBakery MCP to create a blank layout page and custom element](/img/screenshots/chatgpt-create-new-wpbakery-page.png)

> Update the About page: replace the introduction with the text below, add a team section, and adjust the spacing for mobile devices. Keep the page as a draft for review.

![Example instruction in ChatGPT asking WPBakery MCP to update a pricing page](/img/screenshots/chatgpt-edit-existing-wpbakery-page.png)

Identify the page, describe the expected result, and state whether the AI should use existing elements or generate a custom element. Review the result before publishing.

## Manage connections

You can connect multiple AI clients to the same website. Each connection requires separate authorization. Use the WPBakery AI section of the [Support Portal](https://support.wpbakery.com/) to review subscriptions, connected websites, and authorized AI clients, and to disconnect access.

The plugin's MCP screen also lets you review and manage clients connected to the current website.

## Connecting a customer's AI client

If the license and Support Plus subscription belong to your account, you need to assist your customer with authorization. Sign in to your Support Portal account and approve the connection yourself. Do not share your account credentials with the customer.

![WPBakery AI section of the Support Portal showing websites, Support Plus status, MCP connections, and authorized AI clients](/img/screenshots/support-portal-mcp-management.png)

## Review activity

The plugin's activity screen records MCP tool calls made on your website. You can review the action, the affected object where applicable, and whether the call succeeded or returned an error.

Review generated custom elements separately in Custom elements.

<iframe style={{maxWidth: '800px', width: '100%'}} height="450" src="https://www.youtube.com/embed/xV10BrKBoh0" title="WPBakery MCP" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

## Manage WordPress content and abilities

WPBakery MCP can work with WordPress content and use abilities provided by WordPress, plugins, and themes. This lets your AI client perform supported actions on your website in addition to editing WPBakery layouts.

### Manage WordPress content

You can ask your AI client to manage posts and supported custom post types, categories, tags, custom fields, and media information. It can also update site settings such as the site title, tagline, logo, site icon, and homepage.

For example, you can ask:

> Create a draft post titled “Spring Garden Ideas” in the Gardening category. Add the text below as the content and set the uploaded garden photo as the featured image.

> Change the site tagline to “Thoughtful design for everyday living” and set the About page as the homepage.

WPBakery MCP uploads are subject to WordPress upload restrictions. MCP does not accept HTML, JavaScript, SVG, or XML files, even if your website otherwise permits those formats.

### Choose which WordPress abilities your AI client can use

WordPress abilities are off by default. To manage them, go to **WPBakery Page Builder > WPBakery AI > MCP**, turn on **WordPress abilities**, then enable or disable the listed abilities individually.

The abilities shown depend on your website’s installed plugins and themes. If your WooCommerce installation provides compatible product-management abilities and you enable them, your AI client can use the supported actions to create or update products.

The **Access** column shows the access level each ability has. Which abilities your AI client can use also depends on the access level you granted when creating its MCP connection. Abilities marked **Read-only** can retrieve information but cannot change it. Site information and user information abilities are read-only; user information can be retrieved, but users cannot be managed. Abilities marked Full access can make changes and are available only when the AI client’s connection has Full access.

Abilities for managing plugins or themes are not available.

For example, you can ask your AI client:

> Create a draft product called “Ceramic Planter” in the Home and Garden category, using the price and description below.

> Update the description of the “Ceramic Planter” product.

The actions your AI client can perform depend on the abilities enabled on the MCP screen, the access level granted to its connection, and the abilities provided by your installed plugins and themes.

![WPBakery MCP screen showing enabled WordPress and WooCommerce abilities with their access levels](/img/screenshots/wpbakery-mcp-wordpress-abilities.png)

## Frequently asked questions

### What is MCP?

**MCP (Model Context Protocol)** is an open standard and open-source technology that allows AI assistants, like ChatGPT and Claude, to connect with other applications or websites to perform tasks for you. It is often compared to a “USB-C port for AI” because USB-C provides a standard connection between devices, while MCP provides a standard connection between AI tools and other software.

WPBakery MCP allows you to connect your website to the AI of your choice and use natural-language instructions to create or edit content, including creating new content elements.

### Is WPBakery MCP the same as the built-in [AI Assistant](/docs/wpbakery-ai/wpbakery-ai-assistant) features?

No. WPBakery MCP connects an external AI client to your website so it can perform supported editing actions. It requires the separate WPBakery AI plugin and its own authorized connection.

### Can I edit AI-created content in WPBakery?

Yes. Content created with WPBakery elements remains editable in WPBakery. Generated custom elements also appear in the Add Element window while the WPBakery AI plugin is active.

### Why can't my AI client generate a custom element?

Custom element generation requires Full access and sufficient permissions for the WordPress user the connection acts as. Check both the connection's access level and its assigned user.

### What happens if Support Plus expires?

WPBakery MCP access stops. Connected AI clients can no longer interact with the website through WPBakery MCP.

### Can WPBakery MCP manage everything in WordPress?

No. WPBakery MCP supports specific actions. In addition to working with WPBakery layouts, it can manage supported WordPress content, such as posts, custom post types, categories, tags, custom fields, media information, and selected site settings. It can also use abilities provided by installed plugins and themes. For example, when WooCommerce is active, its available abilities may let your AI client create or update products.

Site and user information abilities are read-only. Users, plugins, and themes cannot be managed through these abilities.

### Where is the developer technical documentation?

See the [WPBakery AI MCP developer documentation](/devs/wpbakery-ai/overview).

### How can I control which WordPress abilities my AI client can use?

Go to **WPBakery Page Builder > WPBakery AI > MCP** and turn on **WordPress abilities**. You can then enable or disable each listed ability. The **Access** column shows the access level an ability requires. The abilities your AI client can use also depend on the access level you granted when creating its MCP connection. Abilities marked **Read-only** can retrieve information but cannot change it. Abilities marked **Full access** require a connection with Full access and can make changes.

Plugins such as WooCommerce may add abilities to the list. You can enable or disable those abilities individually. Abilities for managing users, plugins, or themes are not available.

### Do I need to refresh MCP tools after updating the WPBakery AI plugin?

It depends on how your AI client connects. ChatGPT keeps the tool list from when you added the app, so go to **Settings > Apps > WPBakery > Refresh** after updating the plugin. Until you refresh, ChatGPT may prompt you to refresh when you ask it to use a tool it does not have yet. The MCP screen shows an orange **Refresh required** label next to that client until you refresh.

Claude and Cursor usually load the updated tools when you start a new chat or reconnect.

If you run the MCP connection locally, upload the updated WPBakery AI plugin ZIP through your WordPress dashboard. The tools re-sync automatically after you replace the plugin version.

### Does WPBakery MCP use my WPBakery AI credits?

No. WPBakery MCP does not use your WPBakery AI Assistant credits. Your connected AI client handles the AI processing and its own usage limits or charges may apply.
