import type { Entry } from './catalog'

// The static build and the running gallery use the same paths and copy.
export function pagePath(id: string, en: boolean) {
  return (en ? '' : 'zh/') + (id ? 'components/' + id + '/' : '')
}

export function documentPath(id: string | undefined, en: boolean) {
  return (en ? '' : 'zh/') + (id ? 'components/' + id + '.md' : 'llms.txt')
}

// Only link real, canonical pages. Category filters have no persistent URL.
export function pageSchema(
  root: string,
  item: Pick<Entry, 'id' | 'title'> | undefined,
  en: boolean,
  copy: { title: string; description: string },
) {
  const home = root + pagePath('', en)
  const url = root + pagePath(item?.id ?? '', en)
  const data = {
    '@context': 'https://schema.org',
    '@type': item ? 'WebPage' : 'CollectionPage',
    url,
    name: copy.title,
    description: copy.description,
    inLanguage: en ? 'en' : 'zh-CN',
    breadcrumb: item
      ? {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Cult UI Vue', item: home },
            { '@type': 'ListItem', position: 2, name: item.title, item: url },
          ],
        }
      : undefined,
  }
  // The HTML parser can close a script tag even inside a JSON string.
  return JSON.stringify(data).replaceAll('<', '\\u003c')
}

export const galleryHeading = (en: boolean) =>
  en ? ['Vue 3 component', ' gallery'] : ['Vue 3 组件', '画廊']
export const lightboardHeading = (en: boolean) =>
  en ? 'Build a Vue 3 LED sign with LightBoard' : '用 Vue 3 做一块能改字的 LED 灯牌'
export const lightboardLink = (en: boolean) =>
  en ? 'Put your station name on LightBoard' : '输入你的站名，试试点阵灯牌'

// The preview, static HTML and downloadable Markdown share the same answers.
export function lightboardQuestions(en: boolean) {
  return [
    {
      question: en
        ? 'Why does 08:45 look different in my app?'
        : '为什么我的 08:45 没有显示成七段数字？',
      answer: en
        ? 'For a fixed time, install lightboard.json and pass text="08:45" and font="7segment". Update text in your app for a live clock. The demo selects the font in its digital computed property. Choose Include demo (lightboard-demo.json) to get that logic, the input, pencil and playback controls.'
        : '只显示固定时间时，安装 lightboard.json，传入 text="08:45" 和 font="7segment"。要做实时时钟，请在应用中更新 text。自动选字体的逻辑在「示例代码」里的 digital。选择「包含交互示例」（lightboard-demo.json）可一起安装这段逻辑、输入框、画笔和播放按钮。',
    },
    {
      question: en ? 'Can LightBoard drive a physical LED sign?' : '能给实体 LED 屏下发节目吗？',
      answer: en
        ? 'LightBoard draws an LED matrix on a web canvas. It has no hardware interface. For a plain scrolling announcement, a CSS animation may be enough.'
        : 'LightBoard 在网页的 Canvas 上绘制点阵，没有向硬件下发节目的接口。如果只需滚动一行普通公告，可以先用 CSS 动画。',
    },
    {
      question: en
        ? 'Is this an official port? Can I use @cult-ui-vue directly?'
        : '这是官方移植吗？能直接用 @cult-ui-vue 安装吗？',
      answer: en
        ? 'Cult UI Vue is an independent Vue 3 port of Cult UI. Configure the @cult-ui-vue registry in components.json before using the namespace, or install by URL without that step.'
        : 'Cult UI Vue 是 Cult UI 的独立 Vue 3 移植。使用 @cult-ui-vue 命名空间前，请先在 components.json 配置注册表。按 URL 安装可以跳过这一步。',
    },
  ]
}

export function installChoice(id: string, en: boolean) {
  return en
    ? `Install ${id}.json to use the component in your own layout. Choose Include demo (${id}-demo.json) to get the Vue example and its dependencies too.`
    : `只需要组件时安装 ${id}.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（${id}-demo.json），一起安装示例和所需依赖。`
}

export function publicRoot(homepage?: string): string | undefined {
  if (!homepage) return
  const url = new URL(homepage)
  if (
    url.protocol !== 'https:' ||
    ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) ||
    url.username ||
    url.password ||
    url.search ||
    url.hash
  )
    throw new Error('Use the public HTTPS gallery URL, including its deployment path, for homepage')
  return url.href.replace(/\/?$/, '/')
}

export function pageCopy(item: Entry | undefined, en: boolean, count: number) {
  if (!item)
    return en
      ? {
          title: `Cult UI Vue — ${count} components for Vue 3, Nuxt and shadcn-vue`,
          description: `An independent Vue 3 port of Cult UI. Try ${count} live examples, inspect the TypeScript source and check Nuxt 4 imports. Start with your own station name on LightBoard.`,
        }
      : {
          title: `Cult UI Vue · ${count} 个 Vue 3 组件，支持 Nuxt 和 shadcn-vue`,
          description: `Cult UI 的独立 Vue 3 移植。在线试用 ${count} 个交互示例，查看 TypeScript 源码和 Nuxt 4 导入方式。先用自己的站名试试点阵灯牌。`,
        }

  const name = item.title
  if (item.id === 'lightboard')
    return en
      ? {
          title: 'Vue 3 LED matrix with text and seven-segment digits | Cult UI Vue',
          description:
            'Type a station name, then try 08:45. See how a Vue 3 demo switches to seven-segment digits, inspect its TypeScript source and find the Nuxt 4 import.',
        }
      : {
          title: 'Vue 3 点阵灯牌 LightBoard · 中文滚动与七段数字 | Cult UI Vue',
          description:
            '在 LightBoard 输入中文站名，再试 08:45，看点阵切成七段数字。查看 Vue 3 示例、TypeScript 源码和 Nuxt 4 导入方式。',
        }
  return en
    ? {
        title: `${name} for Vue 3 · Cult UI Vue`,
        description: `${name} for Vue 3. ${item.description} View the API and source.`,
      }
    : {
        title: `${name} · ${item.zh} · Cult UI Vue`,
        description: `Vue 3 ${item.zh}示例。${item.descriptionZh}查看 ${name} 的 API 和 TypeScript 源码。`,
      }
}
