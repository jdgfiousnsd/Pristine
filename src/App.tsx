import { css } from '@emotion/css';
import { createSignal, For } from 'solid-js';

// type ComponentId = string

function Component(props: {
  // previousComponent: Component | null,
  // nextComponent: Component | null,
  selectPreviousComponent: () => void,
  selectNextComponent: () => void,
  props: { name: string, type: string }[],
  // innerComponent: any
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
          props.selectPreviousComponent()
        }
        if (e.code === "ArrowRight") {
          props.selectNextComponent()
        }
      }}
    >
      <ul
        class={css({
          display: "flex",
          flexDirection: "column"
        })}
      >
        <For each={props.props}>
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
    </div>
  )
}

type Component = {
  previousComponent: Component | null,
  nextComponent: Component | null,
}

export default function App() {
  const 

  return (
    <>
      <Component
        selectPreviousComponent={}
        selectNextComponent={}
        // id="1"
        props={[
          {
            name: "name",
            type: "string"
          },
          {
            name: "type",
            type: "any"
          }
        ]}
      />
    </>
  )
}
