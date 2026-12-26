// Sample terminal output from Cult UI. MIT. These strings are display-only.
export interface TerminalLine {
  text: string
  color?: string
  delay?: number
}
export interface TabContent {
  label: string
  command: string
  lines: TerminalLine[]
}
export const defaultTerminalTabs: TabContent[] = [
  {
    label: 'new',
    command: 'vite new my-app',
    lines: [
      { text: '', delay: 80 },
      {
        text: '  Scaffolding project in ./my-app...',
        color: 'text-[#b39aff]',
        delay: 400,
      },
      { text: '', delay: 80 },
      { text: '  Select a framework:', color: 'text-neutral-400', delay: 200 },
      { text: '    Vanilla', color: 'text-neutral-500', delay: 80 },
      { text: '    Vue', color: 'text-neutral-500', delay: 80 },
      { text: '  > React', color: 'text-[#32f3e9]', delay: 80 },
      { text: '    Preact', color: 'text-neutral-500', delay: 80 },
      { text: '    Svelte', color: 'text-neutral-500', delay: 80 },
      { text: '', delay: 200 },
      { text: '  Select a variant:', color: 'text-neutral-400', delay: 200 },
      { text: '  > TypeScript', color: 'text-[#32f3e9]', delay: 80 },
      { text: '', delay: 200 },
      { text: '  Done. Now run:', color: 'text-neutral-400', delay: 300 },
      { text: '', delay: 50 },
      { text: '    cd my-app', color: 'text-neutral-300', delay: 100 },
      { text: '    vite dev', color: 'text-neutral-300', delay: 100 },
    ],
  },
  {
    label: 'dev',
    command: 'vite dev',
    lines: [
      { text: '', delay: 80 },
      {
        text: '  VITE v6.3.0  ready in 124 ms',
        color: 'text-[#b39aff]',
        delay: 400,
      },
      { text: '', delay: 80 },
      {
        text: '  >  Local:   http://localhost:5173/',
        color: 'text-[#32f3e9]',
        delay: 200,
      },
      {
        text: '  >  Network: http://192.168.1.42:5173/',
        color: 'text-neutral-500',
        delay: 100,
      },
      {
        text: '  >  press h + enter to show help',
        color: 'text-neutral-600',
        delay: 100,
      },
      { text: '', delay: 300 },
      {
        text: '  hmr update /src/App.tsx 2ms',
        color: 'text-neutral-500',
        delay: 600,
      },
      {
        text: '  hmr update /src/App.tsx 1ms',
        color: 'text-neutral-500',
        delay: 400,
      },
    ],
  },
  {
    label: 'lint',
    command: 'vite lint ./src',
    lines: [
      { text: '', delay: 80 },
      {
        text: '  Checked 42 files in 8ms',
        color: 'text-neutral-400',
        delay: 300,
      },
      { text: '', delay: 80 },
      { text: '  src/App.tsx:14:5', color: 'text-neutral-500', delay: 150 },
      {
        text: '    warning  Unexpected console statement       no-console',
        color: 'text-yellow-400',
        delay: 100,
      },
      { text: '', delay: 80 },
      { text: '  src/utils.ts:31:1', color: 'text-neutral-500', delay: 150 },
      {
        text: '    warning  Missing return type on function    return-type',
        color: 'text-yellow-400',
        delay: 100,
      },
      { text: '', delay: 80 },
      {
        text: '  src/api/client.ts:7:10',
        color: 'text-neutral-500',
        delay: 150,
      },
      {
        text: "    error    Unused variable 'baseUrl'          no-unused",
        color: 'text-red-400',
        delay: 100,
      },
      { text: '', delay: 80 },
      {
        text: '  3 problems (1 error, 2 warnings)  [8ms]',
        color: 'text-neutral-300',
        delay: 300,
      },
    ],
  },
  {
    label: 'fmt',
    command: 'vite fmt ./src',
    lines: [
      { text: '', delay: 80 },
      {
        text: '  Checked 42 files in 4ms',
        color: 'text-neutral-400',
        delay: 200,
      },
      { text: '', delay: 80 },
      { text: '  Fixed  src/App.tsx', color: 'text-[#22ff73]', delay: 150 },
      {
        text: '  Fixed  src/components/Header.tsx',
        color: 'text-[#22ff73]',
        delay: 100,
      },
      {
        text: '  Fixed  src/utils/format.ts',
        color: 'text-[#22ff73]',
        delay: 100,
      },
      { text: '', delay: 80 },
      { text: '  3 files formatted', color: 'text-neutral-300', delay: 200 },
      { text: '  39 files unchanged', color: 'text-neutral-500', delay: 100 },
      { text: '', delay: 80 },
      { text: '  Done in 4ms', color: 'text-neutral-400', delay: 200 },
    ],
  },
  {
    label: 'test',
    command: 'vite test',
    lines: [
      { text: '', delay: 80 },
      { text: '  RUN  v6.3.0', color: 'text-[#b39aff]', delay: 300 },
      { text: '', delay: 80 },
      { text: '  src/utils.test.ts', color: 'text-neutral-400', delay: 200 },
      {
        text: '    ✓ formats currency correctly',
        color: 'text-[#22ff73]',
        delay: 150,
      },
      {
        text: '    ✓ parses date strings',
        color: 'text-[#22ff73]',
        delay: 100,
      },
      {
        text: '    ✓ handles edge cases',
        color: 'text-[#22ff73]',
        delay: 100,
      },
      { text: '  src/App.test.tsx', color: 'text-neutral-400', delay: 200 },
      {
        text: '    ✓ renders heading',
        color: 'text-[#22ff73]',
        delay: 100,
      },
      {
        text: '    ✓ handles click events',
        color: 'text-[#22ff73]',
        delay: 100,
      },
      { text: '', delay: 80 },
      { text: '  Tests  5 passed (5)', color: 'text-[#22ff73]', delay: 200 },
      { text: '  Time   38ms', color: 'text-neutral-500', delay: 100 },
    ],
  },
  {
    label: 'build',
    command: 'vite build',
    lines: [
      { text: '', delay: 80 },
      {
        text: '  vite v6.3.0 building for production...',
        color: 'text-[#b39aff]',
        delay: 400,
      },
      { text: '', delay: 80 },
      { text: '  transforming...', color: 'text-neutral-500', delay: 300 },
      {
        text: '  ✓ 42 modules transformed.',
        color: 'text-[#22ff73]',
        delay: 300,
      },
      { text: '', delay: 80 },
      { text: '  rendering chunks...', color: 'text-neutral-500', delay: 200 },
      {
        text: '  computing gzip size...',
        color: 'text-neutral-500',
        delay: 200,
      },
      { text: '', delay: 80 },
      {
        text: '  dist/index.html                 0.46 kB  |  gzip:  0.30 kB',
        color: 'text-neutral-400',
        delay: 100,
      },
      {
        text: '  dist/assets/index-Dk2a9f.css    1.28 kB  |  gzip:  0.65 kB',
        color: 'text-neutral-400',
        delay: 80,
      },
      {
        text: '  dist/assets/index-Ba3x7q.js   143.36 kB  |  gzip: 46.12 kB',
        color: 'text-neutral-400',
        delay: 80,
      },
      { text: '', delay: 80 },
      { text: '  ✓ built in 218ms', color: 'text-[#22ff73]', delay: 300 },
    ],
  },
]
