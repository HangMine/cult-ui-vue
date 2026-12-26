import { defineComponent, h, ref, onMounted, watch, type PropType } from 'vue'
import { Check, X } from '@lucide/vue'
import { inferPlaceholderKind, formatFileBytes, type FilePlaceholderKind } from './files'
import { clamp } from './model'
export interface QueuedFile {
  id: string
  file: File
  progress: number
  done: boolean
}
export function fileKey(file: File) {
  return `${file.name}-${file.size}-${file.lastModified}`
}
const fileProp = { type: Object as PropType<File>, required: true as const }
export const FileTypePlaceholder = defineComponent({
  name: 'FileTypePlaceholder',
  props: { kind: { type: String as PropType<FilePlaceholderKind>, required: true } },
  setup(p) {
    return () =>
      h('span', { class: 'cu-file-tile', 'data-kind': p.kind, 'aria-hidden': true }, [
        h('span', { class: 'cu-file-lines' }),
        h('b', p.kind === 'sheet' ? 'XLS' : p.kind === 'generic' ? 'FILE' : p.kind.toUpperCase()),
      ])
  },
})
export const DropzoneFileTypeGlyph = defineComponent({
  name: 'DropzoneFileTypeGlyph',
  props: { file: fileProp },
  setup(p) {
    const url = ref('')
    onMounted(() =>
      watch(
        () => p.file,
        (file, _, cleanup) => {
          url.value = ''
          if (!/^image\/(png|jpeg|gif|webp|avif)$/i.test(file.type) || !URL.createObjectURL) return
          const src = URL.createObjectURL(file)
          url.value = src
          cleanup(() => URL.revokeObjectURL(src))
        },
        { immediate: true },
      ),
    )
    return () =>
      url.value
        ? h('img', { src: url.value, alt: '', class: 'cu-file-image', onError: () => (url.value = '') })
        : h(FileTypePlaceholder, { kind: inferPlaceholderKind(p.file) })
  },
})
export const DropzoneUploadFileRow = defineComponent({
  name: 'DropzoneUploadFileRow',
  props: { file: fileProp, progress: { type: Number, required: true }, complete: Boolean },
  emits: ['remove'],
  setup(p, { emit }) {
    return () =>
      h('div', { class: 'cu-upload-row', 'data-done': p.complete }, [
        h(DropzoneFileTypeGlyph, { file: p.file }),
        h('div', { class: 'cu-upload-info' }, [
          h('div', [
            h('strong', { title: p.file.name }, p.file.name),
            h('small', formatFileBytes(p.file.size)),
          ]),
          h('progress', {
            max: 100,
            value: p.complete ? 100 : clamp(p.progress, 0, 100),
            'aria-label': p.file.name,
          }),
        ]),
        p.complete ? h(Check, { size: 15 }) : h('small', Math.round(clamp(p.progress, 0, 100)) + '%'),
        h(
          'button',
          {
            type: 'button',
            class: 'cu-icon-btn',
            'aria-label': 'Remove ' + p.file.name,
            onClick: () => emit('remove'),
          },
          [h(X, { size: 14 })],
        ),
      ])
  },
})
export const DropzoneUploadFileList = defineComponent({
  name: 'DropzoneUploadFileList',
  props: { items: { type: Array as PropType<QueuedFile[]>, required: true } },
  emits: ['remove'],
  setup(p, { emit }) {
    return () =>
      p.items.length
        ? h(
            'div',
            { class: 'cu-upload-list' },
            p.items.map((item) =>
              h(DropzoneUploadFileRow, {
                key: item.id,
                file: item.file,
                progress: item.progress,
                complete: item.done,
                onRemove: () => emit('remove', item.id),
              }),
            ),
          )
        : null
  },
})
