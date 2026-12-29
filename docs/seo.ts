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

// Give the static gallery and the downloadable Markdown the same answer.
export function installChoice(id: string, en: boolean) {
  if (id === 'lightboard')
    return en
      ? 'For a fixed time, install lightboard.json and pass text="08:45" and font="7segment". Update text in your app for a live clock. For the input, pencil and playback controls, choose Include demo (lightboard-demo.json). The example selects the font. LightBoard draws the LED grid.'
      : '只显示固定时间时，安装 lightboard.json，传入 text="08:45" 和 font="7segment"。要做实时时钟，请在应用中更新 text。需要输入框、画笔和播放按钮时，选择「包含交互示例」（lightboard-demo.json）。示例负责自动选字体，LightBoard 负责绘制点阵。'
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
          description:
            'An independent Vue 3 port of Cult UI. Try the demos, inspect the TypeScript source and install with shadcn-vue. Includes Nuxt 4 examples and an MCP guide.',
        }
      : {
          title: `Cult UI Vue · ${count} 个 Vue 3 组件，支持 Nuxt 和 shadcn-vue`,
          description:
            'Cult UI 的独立 Vue 3 移植。在线试用组件，安装前查看示例和 TypeScript 源码，再用 shadcn-vue 按需安装。提供 Nuxt 4 示例和 MCP 指南。',
        }

  const name = item.title
  if (item.id === 'lightboard')
    return en
      ? {
          title: 'LightBoard for Vue 3 · Cult UI Vue',
          description:
            'Try a Vue 3 LED matrix with Chinese text, drawing and seven-segment digits. Inspect the source, then install the display or the full demo for Vite or Nuxt 4.',
        }
      : {
          title: 'LightBoard · LED 点阵灯牌 · Cult UI Vue',
          description:
            '在 Vue 3 灯牌上显示中文、手绘笔迹和七段数字。在线试用后查看 TypeScript 源码，用 shadcn-vue 安装基础组件或带控制栏的示例。附 Nuxt 4 导入路径。',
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
