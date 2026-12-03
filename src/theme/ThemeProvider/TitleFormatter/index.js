import React from 'react';
import {TitleFormatterProvider} from '@docusaurus/theme-common/internal';

// The site title ("WPBakery API Documentation") fits the developer docs in /devs.
// User docs in /docs come from the default docs plugin and get their own suffix.
const DOCS_SITE_TITLE = 'WPBakery Knowledge Base';

const formatter = (params) => {
  const {plugin} = params;
  if (plugin.name === 'docusaurus-plugin-content-docs' && plugin.id === 'default') {
    return params.defaultFormatter({...params, siteTitle: DOCS_SITE_TITLE});
  }
  return params.defaultFormatter(params);
};

export default function ThemeProviderTitleFormatter({children}) {
  return <TitleFormatterProvider formatter={formatter}>{children}</TitleFormatterProvider>;
}
