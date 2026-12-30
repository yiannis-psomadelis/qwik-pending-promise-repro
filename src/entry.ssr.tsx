import { renderToStream } from '@qwik.dev/core/server';
import Root from './root';
export default (opts: any) =>
  renderToStream(<Root />, { ...opts, streaming: { outOfOrder: true } });
