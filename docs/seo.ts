import type { Entry } from './catalog'

// The static build and the running gallery use the same paths and copy.
export function pagePath(id: string, en: boolean) {
  return (en ? '' : 'zh/') + (id ? 'components/' + id + '/' : '')
}

export function documentPath(id: string | undefined, en: boolean) {
  return (en ? '' : 'zh/') + (id ? 'components/' + id + '.md' : 'llms.txt')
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
            'An independent Vue 3 port of Cult UI. Try LightBoard, Dynamic Island and Halo Select, install source with shadcn-vue or explore the MCP guide.',
        }
      : {
          title: `Cult UI Vue · ${count} 个 Vue 3 组件，支持 Nuxt 和 shadcn-vue`,
          description:
            'Cult UI 的独立 Vue 3 移植。在线体验 LED 点阵灯牌、灵动岛和光晕选择器，用 shadcn-vue 按需安装，查看源码和 MCP 指南。',
        }

  const name = item.title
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
