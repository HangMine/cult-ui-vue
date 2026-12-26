var e=`<script setup lang="ts">
import { KanbanBoard } from 'cult-ui-vue'
import { ref } from 'vue'
import type { ColumnData } from 'cult-ui-vue'
const columns = ref<ColumnData[]>([
  {
    id: 'todo',
    status: 'todo',
    title: 'To do',
    cards: [
      {
        id: 'design',
        title: 'Plan the new landing page',
        tags: [{ label: 'Design', variant: 'design' }],
        assignee: { name: 'Julia Ho' },
        date: 'Sep 04',
      },
      {
        id: 'docs',
        title: 'Write migration notes',
        tags: [{ label: 'Docs', variant: 'docs' }],
        assignee: { name: 'Owen Reed' },
      },
    ],
  },
  {
    id: 'in-progress',
    status: 'in-progress',
    title: 'In progress',
    cards: [
      {
        id: 'api',
        title: 'Add file uploads',
        tags: [{ label: 'Feature', variant: 'feature' }],
        assignee: { name: 'Neha Kapoor' },
        date: 'Sep 05',
      },
      {
        id: 'fix',
        title: 'Restore scroll position',
        tags: [{ label: 'Bug', variant: 'bug' }],
        assignee: { name: 'Ian Li' },
      },
    ],
  },
  {
    id: 'done',
    status: 'done',
    title: 'Done',
    cards: [
      {
        id: 'release',
        title: 'Prepare the release',
        tags: [{ label: 'Done', variant: 'done' }],
        assignee: { name: 'Claudia Lee' },
      },
    ],
  },
])
<\/script>
<template>
  <KanbanBoard v-model="columns" />
</template>
`;export{e as default};