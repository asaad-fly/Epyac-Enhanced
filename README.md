# Epyac Enhanced Landing Page

A modern, responsive landing page showcasing the enhanced version of the Epyac AI model, built with React, Tailwind CSS, and Framer Motion animations. This page emphasizes how Epyac Enhanced improves upon the original base model with advanced reasoning, superior performance, and powerful tools mode.

## 🚀 Features

- **Modern Design**: Clean, professional landing page with gradient backgrounds and smooth animations
- **Responsive Layout**: Optimized for all screen sizes from mobile to desktop
- **Smooth Animations**: Powered by Framer Motion for engaging user experience
- **Interactive Elements**: Hover effects, scroll animations, and button interactions
- **Icon Library**: Beautiful icons using Lucide React
- **Performance Optimized**: Fast loading with Vite build system

## 🛠 Technologies Used

- **React 18** - Modern React with hooks and functional components
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for React
- **Lucide React** - Beautiful, customizable icons
- **PostCSS & Autoprefixer** - CSS processing and vendor prefixing

## 📦 Installation

1. **Clone and navigate to the project directory:**
   ```bash
   cd /path/to/Epyac\ Enhanced/Website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173` to view the landing page.

## 🏗 Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment.

## 📱 Project Structure

```
src/
├── App.jsx          # Main application component
├── main.jsx         # React entry point
├── index.css        # Tailwind CSS and custom styles
└── assets/          # Static assets (if any)

Configuration files:
├── package.json     # Dependencies and scripts
├── vite.config.js   # Vite configuration
├── tailwind.config.js # Tailwind CSS configuration
├── postcss.config.js # PostCSS configuration
└── index.html       # HTML template
```

## 🎨 Customization

### Colors
The landing page uses a custom color palette defined in `tailwind.config.js`:
- Primary: Blue gradient (`blue-600`, `blue-700`)
- Accent: Purple gradient (`purple-500`, `purple-600`)
- Custom gradients for backgrounds and buttons

### Animations
Framer Motion animations are configured in the component:
- `fadeInUp`: Fade in from bottom animation
- `staggerContainer`: Staggered children animations
- Hover effects on interactive elements

### Content
All content is easily customizable in `App.jsx`:
- Hero section with model information and evolution story
- Base vs Enhanced comparison with detailed feature table
- Features section highlighting improvements over the original
- Tools Mode section showcasing advanced capabilities
- Installation guide with commands
- Use cases and examples
- Technical specifications

## 🌟 Key Sections

1. **Hero Section**: Eye-catching introduction emphasizing enhancements over the base Epyac model
2. **Base vs Enhanced**: Comprehensive comparison table showing improvements and capabilities
3. **Features**: Detailed breakdown of model capabilities including enhanced reasoning and performance
4. **Tools Mode**: Advanced tools showcase (calculator, web search, file processing, etc.)
5. **Installation**: Step-by-step setup instructions with Ollama commands
6. **Use Cases**: Real-world applications (n8n, OpenWeb UI, Development, Research)
7. **Specifications**: Technical details and system requirements
8. **Footer**: Links and additional resources

## 🔗 Links

- **Enhanced Model Page**: https://ollama.com/Lazysniper/Epyac-Enhanced
- **Base Model Page**: https://ollama.com/asaad/epyac.1
- **Ollama Download**: https://ollama.com/download
- **Documentation**: https://ollama.com/docs
- **GitHub**: https://github.com/ollama/ollama

## 📄 License

This project is part of the Epyac Enhanced model ecosystem. Built with ❤️ by Asaad Zein.

## 🤝 Contributing

Feel free to contribute improvements, suggest features, or report issues. The landing page is designed to be easily maintainable and extensible.
