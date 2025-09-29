import {defineRouting} from 'next-intl/routing';

const routing = defineRouting({
  locales: ['zh-TW', 'en'],
  defaultLocale: 'zh-TW',
  localePrefix: 'never'
});

export type AppLocale = (typeof routing.locales)[number];

export default routing;

