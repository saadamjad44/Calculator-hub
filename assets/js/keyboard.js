// Calculator Keyboard Functionality - Improved Version

class CalculatorKeyboard {
    constructor(targetInputId, buttons) {
        this.targetInput = document.getElementById(targetInputId);
        this.buttons = buttons;
        this.keyboardId = `keyboard-${targetInputId}`;
    }

    init() {
        if (!this.targetInput) return;
        this.render();
        this.attachEvents();
        this.setupFocusHandler();
    }

    setupFocusHandler() {
        // Show keyboard when input is focused
        this.targetInput.addEventListener('focus', () => {
            this.showKeyboard();
        });

        // Keep track of cursor position
        this.targetInput.addEventListener('click', () => {
            this.lastCursorPosition = this.targetInput.selectionStart;
        });

        this.targetInput.addEventListener('keyup', () => {
            this.lastCursorPosition = this.targetInput.selectionStart;
        });
    }

    showKeyboard() {
        // Hide all other keyboards
        document.querySelectorAll('.calc-keyboard').forEach(kb => {
            kb.classList.remove('active');
        });

        // Show this keyboard
        const keyboard = document.getElementById(this.keyboardId);
        if (keyboard) {
            keyboard.classList.add('active');
        }
    }

    render() {
        // Check if keyboard already exists
        if (document.getElementById(this.keyboardId)) return;

        const keyboardContainer = document.createElement('div');
        keyboardContainer.className = 'calc-keyboard';
        keyboardContainer.id = this.keyboardId;

        const grid = document.createElement('div');
        grid.className = 'keyboard-grid';
        grid.innerHTML = this.buttons.map(btn => this.createButton(btn)).join('');

        keyboardContainer.appendChild(grid);

        // Insert keyboard after the input's form-group
        const formGroup = this.targetInput.closest('.form-group');
        if (formGroup) {
            formGroup.appendChild(keyboardContainer);
        } else {
            this.targetInput.parentNode.appendChild(keyboardContainer);
        }
    }

    createButton(btn) {
        const classes = ['keyboard-btn'];
        if (btn.wide) classes.push('wide');
        if (btn.operator) classes.push('operator');
        if (btn.clear) classes.push('clear');

        return `
            <button type="button"
                    class="${classes.join(' ')}"
                    data-value="${btn.value}"
                    ${btn.action ? `data-action="${btn.action}"` : ''}>
                ${btn.label}
            </button>
        `;
    }

    attachEvents() {
        const keyboard = document.getElementById(this.keyboardId);
        if (!keyboard) return;

        keyboard.addEventListener('click', (e) => {
            const btn = e.target.closest('.keyboard-btn');
            if (!btn) return;

            const value = btn.dataset.value;
            const action = btn.dataset.action;

            if (action === 'clear') {
                this.targetInput.value = '';
            } else if (action === 'backspace') {
                this.targetInput.value = this.targetInput.value.slice(0, -1);
            } else if (value) {
                this.insertValue(value);
            }

            // Focus back on input
            this.targetInput.focus();

            // Trigger input event
            this.targetInput.dispatchEvent(new Event('input', { bubbles: true }));
        });
    }

    insertValue(value) {
        const input = this.targetInput;

        // Get cursor position (use last known position if input lost focus)
        let start = input.selectionStart;
        let end = input.selectionEnd;

        // If cursor position is null (input lost focus), use last known position
        if (start === null || start === undefined) {
            start = this.lastCursorPosition || input.value.length;
            end = start;
        }

        const currentValue = input.value;

        // Insert at cursor position
        input.value = currentValue.substring(0, start) + value + currentValue.substring(end);

        // Move cursor after inserted value
        const newPosition = start + value.length;

        // Set cursor position after a small delay to ensure input is focused
        setTimeout(() => {
            input.setSelectionRange(newPosition, newPosition);
            this.lastCursorPosition = newPosition;
        }, 0);
    }
}

// Keyboard Presets
const KeyboardPresets = {
    numeric: [
        { label: '7', value: '7' },
        { label: '8', value: '8' },
        { label: '9', value: '9' },
        { label: '÷', value: '/', operator: true },
        { label: 'C', value: '', action: 'clear', clear: true },

        { label: '4', value: '4' },
        { label: '5', value: '5' },
        { label: '6', value: '6' },
        { label: '×', value: '*', operator: true },
        { label: '⌫', value: '', action: 'backspace', operator: true },

        { label: '1', value: '1' },
        { label: '2', value: '2' },
        { label: '3', value: '3' },
        { label: '-', value: '-', operator: true },
        { label: '%', value: '%', operator: true },

        { label: '0', value: '0', wide: true },
        { label: '.', value: '.' },
        { label: '+', value: '+', operator: true },
        { label: '=', value: '=', operator: true }
    ],

    percentage: [
        { label: '7', value: '7' },
        { label: '8', value: '8' },
        { label: '9', value: '9' },
        { label: '%', value: '%', operator: true },
        { label: 'C', value: '', action: 'clear', clear: true },

        { label: '4', value: '4' },
        { label: '5', value: '5' },
        { label: '6', value: '6' },
        { label: '+', value: '+', operator: true },
        { label: '⌫', value: '', action: 'backspace', operator: true },

        { label: '1', value: '1' },
        { label: '2', value: '2' },
        { label: '3', value: '3' },
        { label: '-', value: '-', operator: true },
        { label: '×', value: '*', operator: true },

        { label: '0', value: '0', wide: true },
        { label: '.', value: '.' },
        { label: '÷', value: '/', operator: true },
        { label: '=', value: '=', operator: true }
    ],

    finance: [
        { label: '7', value: '7' },
        { label: '8', value: '8' },
        { label: '9', value: '9' },
        { label: '000', value: '000', operator: true },
        { label: 'C', value: '', action: 'clear', clear: true },

        { label: '4', value: '4' },
        { label: '5', value: '5' },
        { label: '6', value: '6' },
        { label: '00', value: '00', operator: true },
        { label: '⌫', value: '', action: 'backspace', operator: true },

        { label: '1', value: '1' },
        { label: '2', value: '2' },
        { label: '3', value: '3' },
        { label: '.', value: '.' },
        { label: '%', value: '%', operator: true },

        { label: '0', value: '0', wide: true },
        { label: '+', value: '+', operator: true },
        { label: '-', value: '-', operator: true },
        { label: '=', value: '=', operator: true }
    ],

    age: [
        { label: '7', value: '7' },
        { label: '8', value: '8' },
        { label: '9', value: '9' },
        { label: '/', value: '/', operator: true },
        { label: 'C', value: '', action: 'clear', clear: true },

        { label: '4', value: '4' },
        { label: '5', value: '5' },
        { label: '6', value: '6' },
        { label: '-', value: '-', operator: true },
        { label: '⌫', value: '', action: 'backspace', operator: true },

        { label: '1', value: '1' },
        { label: '2', value: '2' },
        { label: '3', value: '3' },
        { label: '0', value: '0' },
        { label: '2026', value: '2026', operator: true },

        { label: '2025', value: '2025', operator: true },
        { label: '2024', value: '2024', operator: true },
        { label: '2023', value: '2023', operator: true },
        { label: '2022', value: '2022', operator: true },
        { label: '2020', value: '2020', operator: true }
    ]
};

// Helper function to add keyboard to any input
function addKeyboard(inputId, preset = 'numeric') {
    const buttons = KeyboardPresets[preset] || KeyboardPresets.numeric;
    const keyboard = new CalculatorKeyboard(inputId, buttons);
    keyboard.init();
}

// Export for use in calculator pages
window.CalculatorKeyboard = CalculatorKeyboard;
window.KeyboardPresets = KeyboardPresets;
window.addKeyboard = addKeyboard;
