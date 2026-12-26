var e=`<script setup lang="ts">
import {
  TerminalAnimationRoot,
  TerminalAnimationBackgroundGradient,
  TerminalAnimationContainer,
  TerminalAnimationWindow,
  TerminalAnimationContent,
  TerminalAnimationCommandBar,
  TerminalAnimationOutput,
  TerminalAnimationTrailingPrompt,
  TerminalAnimationTabList,
  TerminalAnimationTabTrigger,
} from 'cult-ui-vue'
const tabs = [
  {
    label: 'create',
    command: 'pnpm create vite studio --template vue-ts',
    lines: [
      { text: '◇ Scaffolding project…', delay: 450 },
      { text: '✓ Studio is ready.', color: '#73edb9' },
    ],
  },
  {
    label: 'dev',
    command: 'pnpm dev',
    lines: [
      { text: 'VITE  ready in 209 ms', color: '#b3a1ff' },
      { text: '➜ Local  http://localhost:5173/', color: '#86e8f8' },
    ],
  },
  {
    label: 'build',
    command: 'pnpm build',
    lines: [
      { text: 'Transforming modules…', delay: 450 },
      { text: '✓ Build complete.', color: '#7af59e' },
    ],
  },
]
<\/script>
<template>
  <TerminalAnimationRoot :tabs="tabs" always-dark>
    <TerminalAnimationBackgroundGradient />
    <TerminalAnimationContainer
      ><TerminalAnimationWindow min-height="240px">
        <TerminalAnimationTabList>
          <TerminalAnimationTabTrigger v-for="(tab, i) of tabs" :key="tab.label" :index="i">{{
            tab.label
          }}</TerminalAnimationTabTrigger>
        </TerminalAnimationTabList>
        <TerminalAnimationContent
          ><TerminalAnimationCommandBar /><TerminalAnimationOutput /><TerminalAnimationTrailingPrompt
        /></TerminalAnimationContent> </TerminalAnimationWindow
    ></TerminalAnimationContainer>
  </TerminalAnimationRoot>
</template>
`;export{e as default};