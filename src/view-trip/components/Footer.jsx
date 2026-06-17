import React from 'react'
import { Mail, Github, Linkedin, Code2, Heart } from "lucide-react";

function Footer({trip}) {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="mt-16 border-t border-gray-200 py-10 text-center text-gray-500">
      <p className="flex items-center justify-center gap-2 text-base">
        Made with 
        <Heart className="h-5 w-5 text-red-500 fill-red-500" /> 
        by 
        <span className="font-semibold text-gray-700">Prince Raj</span>
      </p>

      <p className="mt-4 text-sm">
        © 2026 TrekTailor. All rights reserved.
      </p>

      <div className="mt-6 flex items-center justify-center gap-6">
        <a
          href="mailto:princeraj2403i@gmail.com"
          className="hover:text-blue-600 transition-colors"
          title="Email"
        >
          <Mail className="h-5 w-5" />
        </a>

        <a
          href="https://github.com/princeraj24"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-gray-900 transition-colors"
          title="GitHub"
        >
          <Github className="h-5 w-5" />
        </a>

        <a
          href="https://www.linkedin.com/in/itsprince-raj/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-700 transition-colors"
          title="LinkedIn"
        >
          <Linkedin className="h-5 w-5" />
        </a>
      </div>

      <p className="mt-8 flex items-center justify-center gap-2 text-sm">
        <Code2 className="h-4 w-4" />
        Built with React & Tailwind CSS
      </p>
    </footer>
  )
}

export default Footer