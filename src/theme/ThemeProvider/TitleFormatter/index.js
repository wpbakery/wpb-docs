import React from 'react';
import {TitleFormatterProvider} from '@docusaurus/theme-common/internal';

// The site title ("WPBakery API Documentation") fits the developer docs in /devs.
// User docs in /docs come from the default docs plugin and get their own suffix.
const DOCS_SITE_TITLE = 'WPBakery Knowledge Base';

/**
 * Formats the page <title> and og:title.
 *
 * @param {object} params Docusaurus title formatter params.
 * @param {string} params.title Page title.
 * @param {string} params.siteTitle Site title from the config.
 * @param {{id: string, name: string}} params.plugin Plugin that created the page.
 * @param {(params: object) => string} params.defaultFormatter Docusaurus default formatter.
 * @returns {string} "<page title> | <suffix>", with "WPBakery Knowledge Base" as the suffix for /docs pages.
 */
const formatter = (params) => {
  const {plugin} = params;
  if (plugin.name === 'docusaurus-plugin-content-docs' && plugin.id === 'default') {
    return params.defaultFormatter({...params, siteTitle: DOCS_SITE_TITLE});
  }
  return params.defaultFormatter(params);
};

/**
 * Provides the custom title formatter to the whole site.
 *
 * @param {object} props
 * @param {React.ReactNode} props.children Site content.
 * @returns {React.JSX.Element} The children wrapped in TitleFormatterProvider.
 */
export default function ThemeProviderTitleFormatter({children}) {
  return <TitleFormatterProvider formatter={formatter}>{children}</TitleFormatterProvider>;
}
