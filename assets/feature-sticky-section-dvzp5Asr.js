var e=`<script lang="ts">
export { StickySection } from '../shared/sticky'
export { defaultOSSSectionProjects } from '../shared/oss-projects'
export { OSSSectionComponents } from '../shared/oss-section'
<\/script>
<script setup lang="ts">
import { ArrowUpRight, Star, Users } from '@lucide/vue'
import { StickySection as S } from '../shared/sticky'
import { OSSSectionComponents as C, ProjectIcon } from '../shared/oss-section'
import { defaultOSSSectionProjects, type OSSProject } from '../shared/oss-projects'
const { projects = defaultOSSSectionProjects } = defineProps<{ projects?: OSSProject[] }>()
<\/script>
<template>
  <S.Root class="cu-oss">
    <C.Container>
      <C.Sidebar>
        <S.List as-child
          ><C.SidebarList>
            <S.Item v-for="(project, i) in projects" :key="project.id" as-child :index="i">
              <C.SidebarItem
                ><S.Trigger :index="i"
                  ><ProjectIcon :icon="project.icon" />{{ project.name }}</S.Trigger
                ></C.SidebarItem
              >
            </S.Item>
          </C.SidebarList></S.List
        >
      </C.Sidebar>
      <S.Content as-child
        ><C.Panels>
          <S.Panel v-for="(project, i) in projects" :key="project.id" :index="i" as-child>
            <C.PanelGrid :with-bottom-border="i < projects.length - 1">
              <C.PanelContent>
                <small>{{ project.name }}</small>
                <h3>{{ project.tagline }}</h3>
                <p>{{ project.description }}</p>
                <a :href="project.exploreUrl" target="_blank" rel="noopener noreferrer"
                  >Explore {{ project.name }}<ArrowUpRight :size="15"
                /></a>
                <footer>
                  <span><Star :size="15" />{{ project.stars }} stars</span
                  ><span><Users :size="15" />{{ project.contributors }} contributors</span>
                </footer>
              </C.PanelContent>
              <slot name="image" :project="project" :index="i">
                <C.PanelImage
                  v-if="project.image"
                  :alt="project.name + ' terminal output'"
                  :src="project.image"
                />
                <div v-else class="cu-oss-terminal" :data-package="project.id">
                  <div>
                    <header><i /><i /><i />{{ project.name }} · terminal</header>
                    <pre><span>$</span> pnpm exec {{project.id}} --help

<strong>{{project.name}}</strong>
{{project.tagline}}

<span>→</span> {{project.exploreUrl}}</pre>
                  </div>
                </div>
              </slot>
            </C.PanelGrid>
          </S.Panel>
        </C.Panels></S.Content
      >
    </C.Container>
  </S.Root>
</template>
`;export{e as default};