exports.description = "Enhances 'Select Mode' by allowing selection via file icons and names.";
exports.version = 2;
exports.apiRequired = 10.0;
exports.repo = "VenB304/select-icon";

exports.frontend_js = 'select.js';

exports.config = {
    // === Configuration Group Selector ===
    config_tab: {
        type: 'select',
        defaultValue: 'behavior',
        options: {
            '1. Behavior': 'behavior',
        },
        label: "Configuration Category",
        helperText: "Select a category to view and edit settings.",
        frontend: true
    },

    // === 1. Behavior Settings ===
    selectOnIcon: {
        showIf: x => x.config_tab === 'behavior',
        type: 'boolean', defaultValue: true, label: "Select on Icon Click", helperText: "Clicking the file icon toggles selection when in Select Mode.", frontend: true
    },
    selectOnName: {
        showIf: x => x.config_tab === 'behavior',
        type: 'boolean', defaultValue: true, label: "Select on Name Click", helperText: "Clicking the file name toggles selection when in Select Mode.", frontend: true
    },
    preventNavigation: {
        showIf: x => x.config_tab === 'behavior',
        type: 'boolean', defaultValue: true, label: "Prevent Default Navigation", helperText: "Prevents opening the file/folder when clicking to select.", frontend: true
    }
};
