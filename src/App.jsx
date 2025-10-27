import React from 'react'
import { motion } from 'framer-motion'
import {
  Brain,
  Zap,
  Wrench,
  Image,
  Download,
  Terminal,
  Cpu,
  Clock,
  Star,
  Github,
  ExternalLink,
  CheckCircle,
  ArrowRight,
  Bot,
  Layers,
  Sparkles,
  Rocket,
  Users,
  Code,
  Database,
  Globe
} from 'lucide-react'

const App = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Epyac Enhanced</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#comparison" className="text-gray-600 hover:text-blue-600 transition-colors">Base vs Enhanced</a>
              <a href="#features" className="text-gray-600 hover:text-blue-600 transition-colors">Features</a>
              <a href="#installation" className="text-gray-600 hover:text-blue-600 transition-colors">Install</a>
              <a href="#usecases" className="text-gray-600 hover:text-blue-600 transition-colors">Use Cases</a>
              <a href="#specs" className="text-gray-600 hover:text-blue-600 transition-colors">Specs</a>
            </div>
            <a
              href="https://ollama.com/Lazysniper/Epyac-Enhanced"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Get Model</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Enhanced AI Model for Ollama</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Epyac Enhanced
              </span>
              <br />
              <span className="text-gray-700">Evolution of Epyac AI</span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              The next evolution of Epyac AI — faster, smarter, and more capable than the original.
              Built on the foundation of Epyac to deliver enhanced reasoning, advanced tools mode,
              and superior performance for developers and system administrators. Made By Asaad And Sniper
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <motion.a
                href="https://ollama.com/Lazysniper/Epyac-Enhanced"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center space-x-2 text-lg px-8 py-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download className="w-5 h-5" />
                <span>Download Model</span>
              </motion.a>

              <motion.a
                href="#installation"
                className="btn-secondary flex items-center space-x-2 text-lg px-8 py-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Terminal className="w-5 h-5" />
                <span>Installation Guide</span>
              </motion.a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="card text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Enhanced Reasoning</h3>
                <p className="text-gray-600">Advanced cognitive capabilities beyond the base Epyac model</p>
              </div>

              <div className="card text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Superior Performance</h3>
                <p className="text-gray-600">Optimized and faster than the original Epyac model</p>
              </div>

              <div className="card text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Wrench className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Advanced Tools Mode</h3>
                <p className="text-gray-600">Enhanced tool integration beyond basic commands</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Comparison Section */}
      <section id="comparison" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center space-x-2 bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <ArrowRight className="w-4 h-4" />
              <span>Base vs Enhanced</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Enhanced?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how Epyac Enhanced improves upon the original Epyac model with advanced capabilities,
              better performance, and enhanced tools for developers and system administrators.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {/* Base Model Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="card border-2 border-gray-200"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Base Epyac Model</h3>
                  <p className="text-gray-500">Original Foundation</p>
                </div>
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                  <Bot className="w-6 h-6 text-gray-600" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <span className="text-gray-600">Basic command assistance</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <span className="text-gray-600">Simple arithmetic calculations</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <span className="text-gray-600">Program execution</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <span className="text-gray-600">Task management</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <span className="text-gray-600">Basic Ollama integration</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <a
                  href="https://ollama.com/asaad/epyac.1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex items-center space-x-2 w-full justify-center"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>View Base Model</span>
                </a>
              </div>
            </motion.div>

            {/* Enhanced Model Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="card border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-purple-50"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Epyac Enhanced</h3>
                  <p className="text-blue-600 font-medium">Advanced Evolution</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700 font-medium">Enhanced reasoning & logic</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700 font-medium">Advanced tools mode</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700 font-medium">Faster performance</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700 font-medium">Multimodal capabilities</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700 font-medium">Optimized workflows</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-blue-200">
                <a
                  href="https://ollama.com/Lazysniper/Epyac-Enhanced"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex items-center space-x-2 w-full justify-center"
                >
                  <Download className="w-4 h-4" />
                  <span>Get Enhanced Version</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Detailed Comparison Table */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gray-50 rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">Detailed Comparison</h3>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Feature</th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-600">Base Epyac</th>
                    <th className="text-center py-4 px-6 font-semibold text-blue-600">Enhanced</th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-900">Improvement</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="py-4 px-6 font-medium text-gray-900">Model Size</td>
                    <td className="py-4 px-6 text-center text-gray-600">6.8 GB</td>
                    <td className="py-4 px-6 text-center text-blue-600">6.8 GB</td>
                    <td className="py-4 px-6 text-center text-green-600">Same size, better performance</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-medium text-gray-900">Context Window</td>
                    <td className="py-4 px-6 text-center text-gray-600">128K tokens</td>
                    <td className="py-4 px-6 text-center text-blue-600">128K tokens</td>
                    <td className="py-4 px-6 text-center text-green-600">Enhanced context awareness</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-medium text-gray-900">Reasoning</td>
                    <td className="py-4 px-6 text-center text-gray-600">Basic</td>
                    <td className="py-4 px-6 text-center text-blue-600">Advanced</td>
                    <td className="py-4 px-6 text-center text-green-600">🧠 Superior logic processing</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-medium text-gray-900">Tools Mode</td>
                    <td className="py-4 px-6 text-center text-gray-600">Basic commands</td>
                    <td className="py-4 px-6 text-center text-blue-600">Advanced tools</td>
                    <td className="py-4 px-6 text-center text-green-600">🔧 Calculator, web search, file processing</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-medium text-gray-900">Performance</td>
                    <td className="py-4 px-6 text-center text-gray-600">Standard</td>
                    <td className="py-4 px-6 text-center text-blue-600">Optimized</td>
                    <td className="py-4 px-6 text-center text-green-600">⚡ Faster response times</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-medium text-gray-900">Input Types</td>
                    <td className="py-4 px-6 text-center text-gray-600">Text, Image</td>
                    <td className="py-4 px-6 text-center text-blue-600">Text, Image</td>
                    <td className="py-4 px-6 text-center text-green-600">🌄 Enhanced multimodal processing</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-medium text-gray-900">Developer Focus</td>
                    <td className="py-4 px-6 text-center text-gray-600">Terminal help</td>
                    <td className="py-4 px-6 text-center text-blue-600">Complete workflow</td>
                    <td className="py-4 px-6 text-center text-green-600">💻 Advanced development assistance</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Ready to Experience the Enhancement?</h3>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                Upgrade from the base Epyac model to unlock advanced reasoning, powerful tools mode,
                and optimized performance for your development workflow.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://ollama.com/Lazysniper/Epyac-Enhanced"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2"
                >
                  <Download className="w-5 h-5" />
                  <span>Get Enhanced</span>
                </a>
                <a
                  href="https://ollama.com/asaad/epyac.1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-blue-600 transition-colors flex items-center justify-center space-x-2"
                >
                  <ExternalLink className="w-5 h-5" />
                  <span>View Base Model</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover what makes Epyac Enhanced the preferred choice for advanced AI applications
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <motion.div variants={fadeInUp} className="card group">
              <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Brain className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Enhanced Reasoning</h3>
              <p className="text-gray-600 leading-relaxed">
                Advanced cognitive processing that goes beyond the base Epyac model's capabilities,
                enabling deeper understanding and more sophisticated problem-solving for developers.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="card group">
              <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Optimized Performance</h3>
              <p className="text-gray-600 leading-relaxed">
                Lightning-fast response times and efficient resource utilization that surpasses
                the base Epyac model, making it perfect for both development and production environments.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="card group">
              <div className="w-14 h-14 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Wrench className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Tools Mode</h3>
              <p className="text-gray-600 leading-relaxed">
                Advanced tools mode with calculator, web search, file processing, and more that goes
                beyond the base Epyac model's basic command capabilities, enabling seamless integration
                into complex developer workflows.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="card group">
              <div className="w-14 h-14 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Image className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Multimodal Support</h3>
              <p className="text-gray-600 leading-relaxed">
                Process both text and images with advanced vision capabilities,
                perfect for applications requiring visual understanding.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="card group">
              <div className="w-14 h-14 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Cpu className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">128K Context Window</h3>
              <p className="text-gray-600 leading-relaxed">
                Extended context memory for maintaining long conversations and
                processing complex documents with full context awareness.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="card group">
              <div className="w-14 h-14 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Layers className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Lightweight Design</h3>
              <p className="text-gray-600 leading-relaxed">
                Only 6.8GB in size, making it accessible for standard hardware
                while delivering enterprise-grade AI capabilities.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Installation Section */}
      <section id="installation" className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Quick Installation</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Get started with Epyac Enhanced in just two simple commands
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="card bg-white/10 backdrop-blur-sm border border-white/20"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                  <Terminal className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-semibold">Install with Ollama</h3>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm overflow-x-auto">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-green-400">$</span>
                    <span className="text-white">ollama pull Lazysniper/Epyac-Enhanced</span>
                  </div>
                </div>

                <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm overflow-x-auto">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-green-400">$</span>
                    <span className="text-white">ollama run Lazysniper/Epyac-Enhanced</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <div className="flex items-center space-x-2 bg-white/20 rounded-full px-4 py-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span className="text-sm">Ollama Required</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/20 rounded-full px-4 py-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span className="text-sm">6.8GB Download</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/20 rounded-full px-4 py-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span className="text-sm">Ready to Use</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-500/20 rounded-lg border border-blue-400/30">
                <p className="text-blue-100 text-sm">
                  <strong>Prerequisites:</strong> Make sure you have Ollama installed on your system.
                  Visit <a href="https://ollama.com/download" target="_blank" rel="noopener noreferrer"
                         className="text-blue-300 underline hover:text-white">ollama.com/download</a> to get started.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section id="usecases" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Real-World Applications</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See how Epyac Enhanced powers various platforms and workflows
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            <motion.div variants={fadeInUp} className="card">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Bot className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">OpenWeb UI</h3>
                  <p className="text-gray-500 text-sm">Web Interface Integration</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                Perfect for web-based chat interfaces. Epyac Enhanced provides intelligent responses
                and maintains context across long conversations in OpenWeb UI deployments.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Chat Interface</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Context Aware</span>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">Web Ready</span>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="card">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Database className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">n8n Integration</h3>
                  <p className="text-gray-500 text-sm">Workflow Automation</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                Seamlessly integrate AI capabilities into your n8n workflows. Use Epyac Enhanced
                for intelligent data processing, content generation, and automated decision-making.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Automation</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">API Ready</span>
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">Tool Support</span>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="card">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Code className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Development Assistant</h3>
                  <p className="text-gray-500 text-sm">Code & Documentation</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                Enhance your development workflow with intelligent code assistance, documentation
                generation, and debugging support powered by Epyac Enhanced's advanced reasoning.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">Code Generation</span>
                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">Debugging</span>
                <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm">Documentation</span>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="card">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Globe className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Research Assistant</h3>
                  <p className="text-gray-500 text-sm">Analysis & Insights</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                Leverage the 128K context window for in-depth research, document analysis,
                and generating comprehensive insights from large datasets and research materials.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">Research</span>
                <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm">Large Context</span>
                <span className="bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-sm">Analysis</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Specifications Section */}
      <section id="specs" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Technical Specifications</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to know about Epyac Enhanced's capabilities
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="card">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">Model Details</h3>
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-600 font-medium">Model Size</span>
                    <span className="text-gray-900 font-semibold">6.8 GB</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-600 font-medium">Context Window</span>
                    <span className="text-gray-900 font-semibold">128K tokens</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-600 font-medium">Input Types</span>
                    <div className="flex space-x-2">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">Text</span>
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">Image</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-600 font-medium">Architecture</span>
                    <span className="text-gray-900 font-semibold">Enhanced Epyac</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-600 font-medium">Release Date</span>
                    <span className="text-gray-900 font-semibold">2 months ago</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-gray-600 font-medium">Downloads</span>
                    <span className="text-gray-900 font-semibold">27</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="card">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">System Requirements</h3>
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl flex items-center justify-center">
                    <Cpu className="w-6 h-6 text-white" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Ollama runtime environment</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Minimum 8GB RAM recommended</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">4GB+ available disk space</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">CUDA-compatible GPU (optional, for acceleration)</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Linux, macOS, or Windows</span>
                  </div>
                </div>
              </div>

              <div className="card bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <Rocket className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">Ready to Deploy</h4>
                    <p className="text-gray-600 text-sm">Production-ready and optimized</p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Epyac Enhanced is optimized for production use with efficient memory usage,
                  fast inference times, and robust error handling. Perfect for scaling your AI applications.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full text-sm font-medium mb-6">
              <Rocket className="w-5 h-5" />
              <span>Share Your Cool Projects</span>
            </div>

            <h2 className="text-4xl font-bold mb-6 leading-tight">
              Got Something Amazing?
            </h2>

            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
              Built something incredible with AI? Created an innovative project using Epyac Enhanced or other models?
              We'd love to hear about it and showcase your work!
            </p>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6" />
                </div>
                <span className="text-lg font-semibold">Send us your projects</span>
              </div>

              <a
                href="mailto:asaad.work2010@gmail.com?subject=Cool%20AI%20Project%20Share&body=Hi%20Asaad%2C%0A%0AI%20built%20something%20amazing%20with%20AI%20and%20wanted%20to%20share%20it%20with%20you%21%0A%0AProject%20Name%3A%20%0ADescription%3A%20%0ATech%20Stack%3A%20%0AGitHub%20Link%3A%20%0ALive%20Demo%3A%20%0A%0ABest%20regards%2C"
                className="inline-block bg-white text-blue-400 font-bold text-xl px-8 py-4 rounded-xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                📧 asaad.work2010@gmail.com
              </a>
            </div>

            <p className="text-blue-200 text-sm">
              We love featuring community projects and helping developers showcase their work!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">Epyac Enhanced</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                An enhanced version of Epyac with advanced reasoning, tool support, and multimodal capabilities.
                Built for the future of AI applications. This website was made with Epyac Enhanced.
              </p>
              <div className="flex space-x-4">
                <a
                  href="https://github.com/asaadzx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://ollama.com/Lazysniper/Epyac-Enhanced"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#comparison" className="text-gray-400 hover:text-white transition-colors">Base vs Enhanced</a></li>
                <li><a href="#features" className="text-gray-400 hover:text-white transition-colors">Features</a></li>
                <li><a href="#installation" className="text-gray-400 hover:text-white transition-colors">Installation</a></li>
                <li><a href="#usecases" className="text-gray-400 hover:text-white transition-colors">Use Cases</a></li>
                <li><a href="#specs" className="text-gray-400 hover:text-white transition-colors">Specifications</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Resources</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://ollama.com/download"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Ollama Download
                  </a>
                </li>
                <li>
                  <a
                    href="https://ollama.com/docs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Documentation
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/ollama/ollama"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://discord.gg/ollama"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Discord Community
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Epyac Enhanced. Built with ❤️ by Asaad Zein.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
