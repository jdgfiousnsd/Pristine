import { css } from '@emotion/css';
import { createSignal, createStore, For, Match, Show, Switch } from 'solid-js';

function Unit(props: {
  selectPreviousNode: () => void,
  selectNextNode: () => void,
  changeSpecsVisibility: () => void,
  areSpecsShown: boolean,
  specs: Spec[],
}) {
  return (
    <div
      class={css({
        backgroundColor: "white",
        border: "1px solid black",
        borderRadius: "6px",
        display: "flex",
        flexDirection: "column"
      })}
      onKeyDown={e => {
        if (e.code === "ArrowLeft") {
          props.selectPreviousNode()
        }
        if (e.code === "ArrowRight") {
          props.selectNextNode()
        }
      }}
    >
      <button
        onClick={() => props.changeSpecsVisibility()}
      >
        <Switch>
          <Match when={props.areSpecsShown}>
              <>Hide</>
          </Match>
          <Match when={!props.areSpecsShown}>
            <>Expand</>
          </Match>
        </Switch>
        </button>
      <Show
        when={props.areSpecsShown}
        fallback={<span>...</span>}
      >
        <ul
          class={css({
            display: "flex",
            flexDirection: "column"
          })}
        >
          <For each={props.specs}>
            {(prop) => (
              <li>{prop.name} (<span
                // class={css({

                // })}
              >
                {prop.type}
              </span>)</li>
            )}
          </For>
        </ul>
      </Show>
    </div>
  )
}

function createdEmptyUnit(): Unit {
  return {
    specs: [{ name: "Unknown", type: "Unknown" }],
    isExpanded: false
  }
}

export default function App() {
  const [units, setUnits] = createStore<Unit[]>([])
  return (
    <>
      <button
        onClick={() => {
          setUnits(draft => {
            draft.push(createdEmptyUnit())
          })
        }}
      >
        New thingy
      </button>
      <For each={units}>
        {(unit, idx) => (
          <Unit
            selectPreviousNode={() => { }}
            selectNextNode={() => { }}
            changeSpecsVisibility={() => {
              setUnits(draft => {
                draft[idx()].isExpanded = !draft[idx()].isExpanded
            })}}
            areSpecsShown={unit.isExpanded}
            specs={unit.specs}
          />
        )}
      </For>
    </>
  )
}
