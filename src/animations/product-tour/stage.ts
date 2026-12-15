import { productScene } from './screens';

// These actions open a panel on the same page. Keep the underlying table,
// selection and any open conversation mounted across steps.
const panels: Record<string, { page: string; layers: string[] }> = {
  messages: { page: 'history', layers: ['messages'] },
  trace: { page: 'history', layers: ['messages', 'trace'] },
  models: { page: 'providers', layers: ['models'] },
  audit: { page: 'scope', layers: ['audit'] },
};

export function createStage(frame: HTMLElement, initial: string, zh: boolean) {
  const pages = new Map([[initial, frame.firstElementChild as HTMLElement]]);
  let current = initial;
  let previous: HTMLElement | undefined;
  let fade: Animation | undefined;

  function pageFor(key: string) {
    let page = pages.get(key);
    if (!page) {
      const template = document.createElement('template');
      template.innerHTML = productScene(key, zh);
      page = template.content.firstElementChild as HTMLElement;
      pages.set(key, page);
    }
    return page;
  }

  function showPanel(page: HTMLElement, layer: string) {
    if (page.querySelector('[data-panel="'+layer+'"]')) return;
    page.insertAdjacentHTML('beforeend', productScene(layer, zh, true));
    const panel = page.lastElementChild as HTMLElement;
    panel.dataset.panel = layer;
    page.classList.add('pt-'+layer);
  }

  return (key: string, reduce: boolean) => {
    const {page: base, layers} = panels[key] ?? {page:key, layers:[]};
    const page = pageFor(base);
    layers.forEach(layer => showPanel(page, layer));
    page.querySelectorAll<HTMLElement>('[data-panel]').forEach(panel => {
      panel.toggleAttribute('data-open', layers.includes(panel.dataset.panel!));
    });
    if (base === 'scope') page.classList.toggle('pt-audit', key === 'audit');
    if (base === current) return;

    // Fade just the incoming page over an opaque backing. No empty frame,
    // camera movement or full-table entrance animation between views.
    fade?.cancel();
    previous?.remove();
    const outgoing = pageFor(current);
    current = base;
    frame.append(page);
    if (reduce) {
      outgoing.remove();
      previous = undefined;
      return;
    }
    previous = outgoing;
    fade = page.animate([{opacity:0},{opacity:1}], {duration:220, easing:'ease-out'});
    fade.onfinish = () => {
      if (previous === outgoing && current === base) {
        outgoing.remove();
        previous = undefined;
      }
    };
  };
}
