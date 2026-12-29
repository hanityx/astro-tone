type SearchItem = {
  title: string;
  description: string;
  category: string;
  href: string;
};

const MAX_RESULTS = 6;
let paletteApi: { open: () => void; close: () => void } | null = null;

function normalize(value: string) {
  return value.toLocaleLowerCase().trim();
}

function getItems(): SearchItem[] {
  const data = document.getElementById('search-palette-data');
  if (!data?.textContent) return [];

  try {
    const parsed = JSON.parse(data.textContent);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function scoreItem(item: SearchItem, query: string) {
  if (!query) return 1;
  const title = normalize(item.title);
  const category = normalize(item.category);
  const description = normalize(item.description);
  const haystack = `${title} ${category} ${description}`;

  if (title === query) return 100;
  if (title.startsWith(query)) return 80;
  if (title.includes(query)) return 60;
  if (category.includes(query)) return 40;
  if (description.includes(query)) return 20;
  if (query.split(/\s+/).every((part) => haystack.includes(part))) return 10;
  return 0;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const map: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return map[char];
  });
}

// Safari reports the Enter that commits IME text as keyCode 229 with isComposing already false.
function isComposing(event: KeyboardEvent) {
  return event.isComposing || (event as { keyCode?: number }).keyCode === 229;
}

export function mountSearchPalette(root: ParentNode = document) {
  const dialog = root.querySelector('[data-search-palette]');
  if (!(dialog instanceof HTMLDialogElement)) return;
  if (dialog.dataset.ready === 'true') return;
  dialog.dataset.ready = 'true';

  const input = dialog.querySelector('[data-search-palette-input]');
  const results = dialog.querySelector('[data-search-palette-results]');
  const closeButton = dialog.querySelector('[data-search-palette-close]');
  const fullSearch = dialog.querySelector<HTMLAnchorElement>('[data-search-palette-full]');
  if (!(input instanceof HTMLInputElement) || !(results instanceof HTMLElement)) return;

  const items = getItems();
  let activeIndex = 0;
  let renderedItems: SearchItem[] = [];

  const syncActiveItem = () => {
    results.querySelectorAll<HTMLElement>('[data-search-palette-item]').forEach((item) => {
      item.classList.toggle('is-active', Number(item.dataset.index || 0) === activeIndex);
    });
  };

  const moveActiveItem = (step: number) => {
    activeIndex = Math.max(Math.min(activeIndex + step, renderedItems.length - 1), 0);
    syncActiveItem();
    results.querySelector('.is-active')?.scrollIntoView({ block: 'nearest' });
    // Enter opens the highlighted row from the input, so bring focus back there.
    input.focus();
  };

  const activateFromEvent = (event: Event) => {
    const item = (event.target as HTMLElement).closest<HTMLElement>('[data-search-palette-item]');
    if (!item) return;
    activeIndex = Number(item.dataset.index || 0);
    syncActiveItem();
  };

  const render = () => {
    const query = normalize(input.value);
    if (fullSearch) {
      fullSearch.search = query ? new URLSearchParams({ q: input.value.trim() }).toString() : '';
    }

    renderedItems = items
      .map((item) => ({ item, score: scoreItem(item, query) }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, MAX_RESULTS)
      .map(({ item }) => item);

    activeIndex = Math.min(activeIndex, Math.max(renderedItems.length - 1, 0));

    if (renderedItems.length === 0) {
      results.innerHTML = '<p class="search-palette-empty">No matching posts.</p>';
      return;
    }

    results.innerHTML = renderedItems
      .map(
        (item, index) => `
          <a
            class="search-palette-item${index === activeIndex ? ' is-active' : ''}"
            href="${escapeHtml(item.href)}"
            data-search-palette-item
            data-index="${index}"
          >
            <span class="search-palette-item-main">
              <span class="search-palette-item-title">${escapeHtml(item.title)}</span>
              <span class="search-palette-item-desc">${escapeHtml(item.description)}</span>
            </span>
            <span class="search-palette-item-meta">${escapeHtml(item.category)}</span>
          </a>
        `
      )
      .join('');
  };

  const open = () => {
    if (dialog.open) {
      requestAnimationFrame(() => input.focus());
      return;
    }

    dialog.showModal();
    input.value = '';
    activeIndex = 0;
    render();
    requestAnimationFrame(() => input.focus());
  };

  const close = () => {
    if (dialog.open) dialog.close();
  };

  document.addEventListener('keydown', (event) => {
    if (isComposing(event)) return;

    const target = event.target;
    const isEditable =
      target instanceof HTMLElement &&
      (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

    if (!dialog.open || (isEditable && target !== input)) return;

    if (event.key === 'Escape') {
      close();
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      moveActiveItem(1);
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      moveActiveItem(-1);
      return;
    }

    if (event.key === 'Enter' && target === input && renderedItems[activeIndex]) {
      event.preventDefault();
      window.location.href = renderedItems[activeIndex].href;
    }
  });

  input.addEventListener('input', () => {
    activeIndex = 0;
    render();
  });

  closeButton?.addEventListener('click', () => {
    close();
  });

  results.addEventListener('mouseover', activateFromEvent);
  results.addEventListener('focusin', activateFromEvent);

  dialog.addEventListener('cancel', () => {
    close();
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });

  paletteApi = { open, close };
}

export function openSearchPalette() {
  paletteApi?.open();
}
