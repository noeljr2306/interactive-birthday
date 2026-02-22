# 🎂 An Interactive Birthday Experience

A magical, interactive birthday website with cosmic animations, a blowable candle, and a heartfelt surprise message. Built with pure HTML, CSS, and JavaScript.

![Happy Birthday](https://img.shields.io/badge/Happy-Birthday-blue?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript)

## ✨ Features

### 🌟 Cosmic Visual Effects

- **Animated Starfield** - 230 twinkling stars with varying colors and sizes
- **Dynamic Nebula Background** - Layered radial gradients with hue rotation animation
- **Shooting Stars** - Random shooting stars traversing the sky every 2.8 seconds

### 🕯️ Interactive Candle

- **Realistic Flame Animation** - SVG-based flame with flickering and swaying effects
- **Blow Detection** - Uses Web Audio API to detect microphone input and "blow out" the candle
- **Click Fallback** - Click the candle if microphone is not available

### 🎆 Reveal Experience

- **Multi-phase Extinguish** - 4-phase candle extinguishing animation
- **Smoke Effect** - Rising smoke particles after the flame goes out
- **Heartfelt Overlay** - Beautiful message reveal with staggered animations

### 🎨 Design Elements

- **Three-Tier Cake** - Lavender top, teal middle, rose base
- **Decorative Gems** - Animated twinkling gems on cake tiers
- **Dripping Frosting** - Animated drip effects
- **Typography** - Great Vibes (cursive), Playfair Display (serif), Raleway (sans-serif)

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Microphone access (optional - for blow detection)

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Enjoy! 🎉

```bash
# Simply open the file
open index.html
# Or serve with a local server
npx serve .
```

## 📁 Project Structure

```
birthday-message/
├── index.html      # Main HTML structure
├── style.css       # All styling and animations
├── script.js       # Interactive functionality
└── README.md       # This file
```

## 🎮 How It Works

### The Experience Flow

1. **Landing** - Stars twinkle in the cosmic sky
2. **Header Animates** - "Happy Birthday Chiamaka" fades in
3. **Cake Appears** - Three-tier cake rises into view with decorations
4. **Interaction** - Blow into microphone OR click to extinguish the candle
5. **Candle Stages**:
   - Phase 1: Flickering intensifies
   - Phase 2: Flame shrinks
   - Phase 3: Flame wavers
   - Phase 4: Flame disappears with smoke
6. **Reveal** - The love overlay fades in with the heartfelt message

### Technical Details

#### Starfield Module

- Canvas-based rendering for smooth 60fps animation
- 230 stars with randomized properties
- Sine wave for twinkling effect

#### Blow Detection

- Uses `navigator.mediaDevices.getUserMedia()` for audio access
- Web Audio API `AnalyserNode` for frequency analysis
- Threshold-based detection (avg > 35 triggers blow)

#### Animation System

- CSS keyframe animations for UI elements
- JavaScript `setTimeout` sequencing for candle phases
- RequestAnimationFrame for canvas rendering

## 🎭 Browser Support

| Browser | Version | Support |
| ------- | ------- | ------- |
| Chrome  | 80+     | ✅ Full |
| Firefox | 75+     | ✅ Full |
| Safari  | 14+     | ✅ Full |
| Edge    | 80+     | ✅ Full |

## 🔧 Customization

### Change the Name

Edit `index.html` and replace "Chiamaka" with the recipient's name:

```
html
<h1 class="hdr-name">Your Name</h1>
```

### Change the Message

Edit the love overlay content in `index.html`:

```
html
<div class="love-body">
  <p>Your custom message here...</p>
</div>
```

### Adjust Candle Sensitivity

In `script.js`, modify the threshold:

```
javascript
if (avg > 35) count++;  // Increase for less sensitive, decrease for more
```

### Change Color Scheme

In `style.css`, update CSS variables:

```
css
:root {
  --sky: #06040f;           /* Background color */
  --stardust: #c8b8ff;      /* Primary accent */
  --lavender: #9b7fd4;      /* Secondary accent */
  --rose-soft: #f0a8c8;     /* Tertiary accent */
}
```

## 📝 License

This project is created with love by Noel for Chiamaka. Feel free to use and modify for your own special occasions!

