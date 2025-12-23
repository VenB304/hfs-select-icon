'use strict'; {
    const HFS = window.HFS;

    // We use capture=true to intercept the event before HFS's internal handlers
    window.addEventListener('click', onClick, true);

    function onClick(event) {
        // 1. Must be in Select Mode
        if (!HFS.state.showFilter) return;

        // 2. Identify the clicked entry
        const target = event.target;
        const entry = HFS.elementToEntry(target); // Helper to find the entry from DOM
        if (!entry) return;

        // 3. Check Configs
        const conf = HFS.getPluginConfig();
        const onIcon = conf.selectOnIcon ?? true;
        const onName = conf.selectOnName ?? true;
        const preventNav = conf.preventNavigation ?? true;

        // 4. Identify WHAT was clicked (Icon, Name, or other)
        // HFS DOM structure assumption:
        // entry-icon is usually inside a container or is the image itself.
        // entry-name is a span class="entry-name".

        let isIcon = false;
        let isName = false;

        // Traverse up slightly to see what specific part we hit
        let el = target;
        while (el && el !== document.body && !el.classList.contains('entry') && !el.tagName.match(/LI/i)) {
            // Check for icon indicators (HFS specific classes might vary, but let's check common ones)
            // entry.getDefaultIcon() usually renders an img or svg or span.
            // A clearer way: check strictly if it's NOT the name, and IS 'near' the left?
            // Or check class names.

            if (el.classList.contains('entry-name')) {
                isName = true;
                break;
            }

            // Icon usually doesn't have a specific persistent class across themes, 
            // but often is separate from name.
            // in BrowseFiles.ts: h(CustomCode, { name: 'entryIcon' ... })
            // It's usually the first child or near it.
            // Let's assume if it's NOT the name and NOT the checkbox, it's the icon (simplification).

            // Checkbox check:
            if (el.tagName === 'INPUT' && el.type === 'checkbox') return; // Let checkbox work normally
            if (el.classList.contains('MuiCheckbox-root')) return;

            // Menu button check (entry-panel usually holds the menu button)
            if (el.closest('.entry-panel')) return; // Don't intercept menu button or details

            if (el.tagName === 'IMG' || el.tagName === 'SVG' || el.classList.contains('icon')) {
                isIcon = true;
            }

            el = el.parentElement;
        }

        // If we didn't confirm name, and it's not excluded (checkbox/menu), 
        // and we are inside an entry... assume Icon if it looks like the icon area.
        // Actually, if we are here, we are clicking the entry.
        // If we found 'entry-name', isName=true.
        // If we didn't find 'entry-name', we likely clicked the icon or the row padding.

        // Refinement: HFS "entry" usually links to the file.
        // If we click the <a> tag wrapping the name/icon?
        // In BrowseFiles.ts: 
        // <li class="file">
        //    <Checkbox />
        //    <span class="link-wrapper">
        //       <a href="..."> ... <span class="entry-name">...</span> </a>
        //    </span>
        // </li>

        // If we click the <a>, we want to intercept.
        // We need to differentiate clicking Name vs Icon if keys are separate, 
        // but often they are wrapped in the same link.
        // However, if the user explicitly differentiates in config, we try to honor it.

        if (target.closest('.entry-name')) isName = true;
        else if (target.closest('.file-menu-button')) return; // Explicitly ignore menu
        else isIcon = true; // Fallback: if it's the entry link but not the name, it's the icon area.

        const shouldSelect = (isName && onName) || (isIcon && onIcon);

        if (shouldSelect) {
            // Toggle Selection
            const isSelected = HFS.state.selected[entry.uri];
            if (isSelected) {
                delete HFS.state.selected[entry.uri];
            } else {
                HFS.state.selected[entry.uri] = true;
            }

            // Force update UI (Valtio proxy handles this usually)

            // Prevent Default Action (Opening file)
            if (preventNav) {
                event.preventDefault();
                event.stopPropagation();
            }
        }
    }
}
