import { component$, Pending, useSignal } from '@qwik.dev/core';

const Player = component$<{ name: string }>((props) => {
  const clicked = useSignal('');
  return (
    <button id="player" onClick$={() => (clicked.value = props.name)}>
      player: {clicked.value}
    </button>
  );
});

const Segment = component$(() => {
  const loaded = useSignal(() => Promise.resolve('loaded'));
  const clicked = useSignal('');
  return (
    <button
      id="segment"
      onClick$={async () => (clicked.value = await loaded.value)}
    >
      segment: {clicked.value}
    </button>
  );
});

export default component$(() => (
  <>
    <Player name="First" />
    <Pending fallback$={() => <i>Waiting</i>}>
      <Segment />
    </Pending>
  </>
));
