'use strict'; {
    const HFS = window.HFS;
    const conf = HFS.getPluginConfig();

    // We use capture=true to intercept the event before HFS's internal handlers
    window.addEventListener('click', onClick, true);

    function onClick(event) {
        // 1. Must be in Select Mode
        if (!HFS.state.showFilter) return;

        // 2. Identify the clicked entry
        const target = event.target;
        let entry = HFS.elementToEntry(target); // Helper to find the entry from DOM

        // Fallback for special characters (Japanese, Brackets) where exact URI match fails due to encoding
        if (!entry) {
            const li = target instanceof HTMLElement ? target.closest('li') : null;
            if (li) {
                const a = li.querySelector('.link-wrapper a');
                if (a && a.href) {
                    try {
                        const path = new URL(a.href).pathname;
                        const decoded = decodeURIComponent(path);
                        const list = HFS.state.list || [];
                        entry = list.find(e => {
                            try { return decodeURIComponent(e.uri) === decoded; } catch { return false; }
                        });
                    } catch (e) { }
                }
            }
        }

        if (!entry) return;

        // 3. Check Configs
        // 3. Check Configs
        const onIcon = conf.selectOnIcon ?? true;
        const onName = conf.selectOnName ?? true;
        const preventNav = conf.preventNavigation ?? true;

        // 4. Identify WHAT was clicked (Icon, Name, or other)

        let isIcon = false;
        let isName = false;

        // Traverse up slightly to check if we hit Name or other specific pars
        let el = target;
        while (el && el !== document.body && !el.classList.contains('entry') && !el.tagName.match(/LI/i)) {
            if (el.classList.contains('entry-name')) {
                isName = true;
                break;
            }

            // Checkbox check:
            if (el.tagName === 'INPUT' && el.type === 'checkbox') return; // Let checkbox work normally
            if (el.classList.contains('MuiCheckbox-root')) return;

            // Menu button check
            if (el.closest('.entry-panel')) return; // Don't intercept menu button or details

            if (el.tagName === 'IMG' || el.tagName === 'SVG' || el.classList.contains('icon')) {
                isIcon = true;
            }

            el = el.parentElement;
        }

        // Fallback checks
        if (!isName) {
            if (target.closest('.entry-name')) isName = true;
            else if (target.closest('.file-menu-button')) return; // Explicitly ignore menu
            else isIcon = true; // Fallback: if it's the entry link but not the name, it's the icon area.
        }

        const shouldSelect = (isName && onName) || (isIcon && onIcon);

        if (shouldSelect) {
            // Toggle Selection
            const isSelected = HFS.state.selected[entry.uri];
            if (isSelected) {
                delete HFS.state.selected[entry.uri];
            } else {
                HFS.state.selected[entry.uri] = true;
            }

            // Prevent Default Action (Opening file)
            if (preventNav) {
                event.preventDefault();
                event.stopPropagation();
            }
        }
    }
}
