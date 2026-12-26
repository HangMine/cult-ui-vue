import { type Slot, type SlotsType, defineComponent } from 'vue'
export type CheckpointLine = { id: string; color: 'blue' | 'red' }
export const CHECKPOINT_LINES: CheckpointLine[] = Array.from({ length: 6 }, (_, i) => ({
  id: 'line-' + (i + 1),
  color: i % 2 ? 'red' : 'blue',
}))
export interface SecurityCheckpointLineLayerProps {
  lines: CheckpointLine[]
  mounted: boolean
  cardLeft?: number
}
function signalLayer(color: CheckpointLine['color']) {
  return defineComponent(
    (props: SecurityCheckpointLineLayerProps) => () => (
      <div
        aria-hidden="true"
        data-slot={`security-checkpoint-${color}-lines`}
        class={['cu-check-layer', 'is-' + color]}
      >
        {props.lines.map((line, i) => (
          <div key={line.id}>
            {line.color === color && (
              <i
                style={{
                  width: !props.mounted
                    ? '0%'
                    : color === 'blue'
                      ? '100%'
                      : props.cardLeft != null
                        ? props.cardLeft + 'px'
                        : 'var(--edge)',
                  transitionDelay: i * 0.08 + 0.15 + 's',
                }}
              />
            )}
          </div>
        ))}
      </div>
    ),
    {
      props: ['lines', 'mounted', 'cardLeft'],
      name: color === 'red' ? 'SecurityCheckpointRedLines' : 'SecurityCheckpointBlueLines',
    },
  )
}
export const SecurityCheckpointBlueLines = signalLayer('blue')
export const SecurityCheckpointRedLines = signalLayer('red')
export interface SecurityCheckpointCardProps {
  title: string
  subtitle: string
  message: string
  mounted: boolean
}
export const SecurityCheckpointCard = defineComponent(
  (props: SecurityCheckpointCardProps, { slots }) =>
    () => (
      <div class="cu-check-card" data-slot="security-checkpoint-card" data-mounted={props.mounted}>
        <div>
          <span>
            <strong>{props.title}</strong> {props.subtitle}
          </span>
          <i />
        </div>
        <p>{slots.default?.() ?? props.message}</p>
      </div>
    ),
  {
    props: ['title', 'subtitle', 'message', 'mounted'],
    name: 'SecurityCheckpointCard',
    slots: Object as SlotsType<{ default?: Slot }>,
  },
)
