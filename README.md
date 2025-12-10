# LivishOS Portfolio v2.0 - Linux Terminal Theme

An interactive terminal-style portfolio built with React, Vite, and Tailwind CSS v4.

## 🚀 Features

- **Interactive Terminal Interface**: Type commands to explore the portfolio
- **Linux/Unix Aesthetic**: Green-on-black terminal theme with monospace fonts
- **Neofetch-Style System Info**: Display system information in classic Linux style
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Command History**: Full command-line experience with input history
- **Multiple Sections**: About, Skills, Experience, Projects, and Contact information

## 📋 Available Commands

Type these commands in the terminal:

- `all` - Show full profile (all sections at once)
- `about` - Display professional summary
- `skills` - List technical skills by category
- `exp` - Show work experience
- `project` - Display featured project
- `contact` - Show contact information
- `neofetch` - Display system info (Linux-style)
- `clear` - Clear terminal history
- `help` - Show available commands

## 🛠️ Technologies Used

- **React 19.0.0** - UI framework
- **Vite 7.2.4** - Build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS framework
- **Lucide React** - Icon library
- **@tailwindcss/vite** - Tailwind CSS Vite plugin

## 📦 Installation

1. **Clone or download the project**

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

## 🏗️ Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## 🌐 Deployment

See [DEPLOY.md](./DEPLOY.md) for detailed deployment instructions for:
- Vercel (Recommended)
- Netlify
- GitHub Pages
- Cloudflare Pages
- Manual deployment

## 🎨 Customization

### Update Personal Information

Edit `src/App.jsx` and modify:

- **Name**: Update in the `neofetch` command output
- **Skills**: Modify the `skills` object (lines 13-18)
- **Experience**: Update the experience details in the `exp` case
- **Projects**: Modify project information in the `project` case
- **Contact**: Update email, phone, and LinkedIn in the `contact` case

### Change Theme Colors

Edit `src/index.css` to customize the terminal colors:

```css
--color-terminal-black: #0c0c0c;  /* Background */
--color-terminal-green: #00ff00;  /* Primary text */
--color-terminal-dim: #00cc00;    /* Dimmed text */
```

### Modify Terminal Prompt

In `src/App.jsx`, search for `livish@portfolio` and replace with your preferred username.

## 📁 Project Structure

```
portfolio2/
├── public/              # Static assets
├── src/
│   ├── App.jsx         # Main application component
│   ├── index.css       # Global styles and Tailwind imports
│   └── main.jsx        # Application entry point
├── index.html          # HTML template
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite configuration
├── tailwind.config.js  # Tailwind CSS configuration
├── postcss.config.js   # PostCSS configuration
├── DEPLOY.md           # Deployment guide
└── README.md           # This file
```

## 🎯 Key Features Explained

### Terminal Simulation
The portfolio simulates a real Linux terminal with:
- Command prompt (`livish@portfolio:~$`)
- Command history
- Input handling with Enter key
- Error messages for invalid commands

### Component-Based Rendering
Each command can render either:
- Plain text output
- Rich React components with styling
- Error messages

### Responsive Design
- Mobile-friendly terminal interface
- Adaptive grid layouts for skills
- Touch-friendly input

## 🐛 Troubleshooting

**Terminal input not working?**
- Click inside the terminal window to focus the input field

**Styles not loading?**
- Ensure all dependencies are installed: `npm install`
- Clear browser cache and reload

**Build errors?**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

## 📝 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📧 Contact

- **Email**: livishkumarlk83@gmail.com
- **Phone**: +91 9363254736
- **LinkedIn**: [linkedin.com/in/livishkumar53716728a](http://www.linkedin.com/in/livishkumar53716728a)

---

**Built with ❤️ using React + Vite + Tailwind CSS**
