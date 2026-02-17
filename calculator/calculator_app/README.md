# Calculator Web Application

A modern, fully functional web-based calculator with a beautiful user interface.

## Features

- ✅ Basic arithmetic operations (addition, subtraction, multiplication, division)
- ✅ Decimal number support
- ✅ Sign toggle (positive/negative)
- ✅ Delete last digit functionality
- ✅ Clear/Reset functionality
- ✅ Responsive design (works on desktop and mobile)
- ✅ Keyboard support for fast calculations
- ✅ Beautiful gradient UI with smooth animations

## File Structure

```
calculator/
├── index.html      # Main HTML file with calculator layout
├── style.css       # Styling and responsive design
├── script.js       # Calculator logic and event handling
└── README.md       # This file
```

## How to Use

1. Open `index.html` in any modern web browser
2. Click buttons to perform calculations or use your keyboard:
   - Numbers: 0-9
   - Operations: +, -, *, /
   - Calculate: Enter or =
   - Delete: Backspace
   - Clear: ESC or C

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| 0-9 | Enter numbers |
| . | Decimal point |
| + | Addition |
| - | Subtraction |
| * | Multiplication |
| / | Division |
| Enter / = | Calculate result |
| Backspace | Delete last digit |
| ESC / C | Clear display |

## Browser Compatibility

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Features in Detail

### Basic Operations
Perform standard arithmetic: add, subtract, multiply, and divide numbers.

### Decimal Support
Enter decimal numbers with the `.` button or keyboard.

### Sign Toggle
Use the `±` button to toggle between positive and negative values.

### Delete Function
The `DEL` button removes the last entered digit.

### Error Handling
Division by zero is prevented with an alert message.

## Design

- Modern gradient purple background
- Clean white calculator interface
- Color-coded buttons (blue for operators, green for equals)
- Smooth animations and hover effects
- Fully responsive for all screen sizes

## Technical Details

- Pure HTML5, CSS3, and JavaScript (no dependencies)
- Uses CSS Grid for button layout
- Event listeners for both mouse clicks and keyboard input
- Proper floating-point arithmetic handling
- Prevention of multiple decimal points
