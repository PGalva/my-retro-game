# 🎮 Super Kiro World

A classic 2D platformer game built with vanilla JavaScript and HTML5 Canvas. Guide Kiro through challenging platforms, collect golden coins, and reach the finish line!

![Super Kiro World](kiro-logo.png)

## 🕹️ How to Play

### Controls
- **Arrow Keys** or **WASD**: Move left/right
- **Spacebar**: Jump (only when on ground)

### Objective
- Collect all golden coins for points
- Navigate through platforms to reach the end
- Don't fall off the screen or you'll lose a life!
- Complete the level with all 3 lives intact

## ✨ Features

- **Smooth Physics**: Gravity-based movement with realistic friction
- **Particle System**: Visual effects for enhanced gameplay feel
- **Scrolling Camera**: Follows the player through the level
- **Lives System**: 3 lives with respawn mechanics
- **Score Tracking**: Earn 10 points per collectible
- **Responsive Controls**: Immediate input response for precise platforming
- **Retro Aesthetic**: Classic platformer look with modern polish

## 🎨 Visual Design

- **Color Scheme**: Kiro brand purple (#790ECB) with retro platformer aesthetics
- **Sky Blue Background**: Classic platformer atmosphere
- **Brown & Green Platforms**: Earth-toned platforms with grass tops
- **Golden Collectibles**: Shiny coins with star effects
- **Character Sprite**: Custom Kiro logo sprite with directional facing

## 🛠️ Technical Stack

- **Language**: Vanilla JavaScript (ES6+)
- **Rendering**: HTML5 Canvas API
- **Build System**: None - runs directly in browser
- **Dependencies**: Zero external libraries

### Game Constants
```javascript
Canvas: 800x600
Gravity: 0.5
Jump Power: -12
Move Speed: 5
Friction: 0.8
Player Size: 40px
```

## 🚀 Getting Started

1. Clone this repository
2. Open `index.html` in a modern web browser
3. Start playing immediately - no build step required!

```bash
# Clone the repository
git clone <your-repo-url>

# Navigate to the directory
cd super-kiro-world

# Open in browser (or just double-click index.html)
open index.html
```

## 📁 Project Structure

```
/
├── index.html          # Main HTML entry point
├── game.js             # All game logic and rendering
├── style.css           # UI styling and layout
├── kiro-logo.png       # Player character sprite
└── README.md           # This file
```

## 🎯 Game Mechanics

### Physics System
- Gravity constantly pulls the player downward
- Friction slows horizontal movement when no input is detected
- Jump power provides upward velocity only when grounded
- Collision detection uses AABB (Axis-Aligned Bounding Box)

### Collision System
- **Platform Landing**: Detect top collisions for standing
- **Ceiling Bumps**: Stop upward movement when hitting platform bottoms
- **Side Collisions**: Prevent walking through platform sides
- **Collectible Pickup**: Trigger on overlap with player

### Camera System
- Follows player horizontally with offset
- Smooth vertical tracking centered on player
- Keeps player visible while showing level ahead

## 🎨 Customization

Want to modify the game? Here are some easy tweaks:

### Adjust Difficulty
```javascript
// In game.js, modify these constants:
const GRAVITY = 0.5;        // Higher = faster falling
const JUMP_POWER = -12;     // More negative = higher jumps
const MOVE_SPEED = 5;       // Higher = faster movement
```

### Add More Levels
Modify the `createLevel()` function to add new platforms and collectibles.

### Change Colors
Edit `style.css` to customize the UI theme and colors.

## 🏆 Performance

- Target: 60 FPS gameplay
- Optimized collision detection
- Efficient particle system with max limit
- Smooth camera interpolation
- Immediate input response (<16ms)

## 🤝 Contributing

This game was built during the AWS re:Invent workshop. Feel free to fork and enhance it with your own features!

## 📝 License

This project is open source and available for educational purposes.

## 🎉 Credits

Built with ❤️ using Kiro AI Assistant during AWS re:Invent workshop.

---

**Enjoy playing Super Kiro World!** 🚀
