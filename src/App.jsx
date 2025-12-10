import React, { useState, useEffect } from 'react';
import { Terminal, Code, Database, Globe, Server, Folder, FileText, User, Mail, Phone, ExternalLink, Minimize2, Maximize2, X, ChevronRight } from 'lucide-react';

export default function App() {
    const [input, setInput] = useState('');
    const [history, setHistory] = useState([
        { type: 'system', content: 'Welcome to LivishOS v2.0.0 LTS (GNU/Linux)' },
        { type: 'system', content: 'Type "help" to see available commands.' },
        { type: 'system', content: 'Type "all" to see available commands ' },
    ]);
    const [activeWindow, setActiveWindow] = useState('terminal');

    const skills = {
        frontend: ['HTML', 'CSS', 'JavaScript', 'React', 'Figma'],
        backend: ['Java', 'Python', 'Spring Boot', 'Flask', 'FastAPI'],
        database: ['PostgreSQL', 'Neo4j', 'Apache Solr'],
        devops: ['Linux', 'Docker', 'AWS', 'Azure', 'CI/CD', 'Git']
    };

    const commands = {
        help: 'Available commands: all, about, skills, exp, project, contact, clear, neofetch',
        all: 'Show full profile (all sections)',
        about: 'Display professional summary',
        skills: 'List technical skills',
        exp: 'Show work experience',
        project: 'Show featured project',
        contact: 'Show contact information',
        clear: 'Clear terminal history',
        neofetch: 'Display system info',
    };

    const handleCommand = (cmd) => {
        const trimmedCmd = cmd.trim().toLowerCase();

        if (trimmedCmd === 'clear') {
            setHistory([]);
            return;
        }

        const newHistory = [...history, { type: 'input', content: cmd }];

        switch (trimmedCmd) {
            case 'help':
                newHistory.push({ type: 'output', content: commands.help });
                break;
            case 'all':
                // About
                newHistory.push({
                    type: 'component',
                    component: (
                        <div className="p-4 border border-green-500/30 rounded bg-black/50">
                            <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><User size={20} /> Professional Summary</h3>
                            <p className="mb-2">Dedicated Computer Science Engineering graduate with expertise in:</p>
                            <ul className="list-disc list-inside mb-2 pl-4">
                                <li>Software Development</li>
                                <li>Data Science</li>
                                <li>IoT Projects</li>
                            </ul>
                            <div className="grid grid-cols-3 gap-4 mt-4 text-center">
                                <div className="border border-green-500 p-2">
                                    <div className="text-2xl font-bold">7.5</div>
                                    <div className="text-xs">CGPA</div>
                                </div>
                                <div className="border border-green-500 p-2">
                                    <div className="text-2xl font-bold">6+</div>
                                    <div className="text-xs">Month's</div>
                                </div>
                                <div className="border border-green-500 p-2">
                                    <div className="text-2xl font-bold">15+</div>
                                    <div className="text-xs">Techs</div>
                                </div>
                            </div>
                        </div>
                    )
                });
                // Skills
                newHistory.push({
                    type: 'component',
                    component: (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                            <div className="border border-green-500/50 p-3">
                                <h4 className="border-b border-green-500/50 mb-2 font-bold flex items-center gap-2"><Globe size={16} /> Frontend</h4>
                                <div className="flex flex-wrap gap-2">{skills.frontend.map(s => <span key={s} className="px-2 py-0.5 bg-green-900/30 text-green-300 text-sm rounded">[{s}]</span>)}</div>
                            </div>
                            <div className="border border-green-500/50 p-3">
                                <h4 className="border-b border-green-500/50 mb-2 font-bold flex items-center gap-2"><Server size={16} /> Backend</h4>
                                <div className="flex flex-wrap gap-2">{skills.backend.map(s => <span key={s} className="px-2 py-0.5 bg-green-900/30 text-green-300 text-sm rounded">[{s}]</span>)}</div>
                            </div>
                            <div className="border border-green-500/50 p-3">
                                <h4 className="border-b border-green-500/50 mb-2 font-bold flex items-center gap-2"><Database size={16} /> Database</h4>
                                <div className="flex flex-wrap gap-2">{skills.database.map(s => <span key={s} className="px-2 py-0.5 bg-green-900/30 text-green-300 text-sm rounded">[{s}]</span>)}</div>
                            </div>
                            <div className="border border-green-500/50 p-3">
                                <h4 className="border-b border-green-500/50 mb-2 font-bold flex items-center gap-2"><Terminal size={16} /> DevOps</h4>
                                <div className="flex flex-wrap gap-2">{skills.devops.map(s => <span key={s} className="px-2 py-0.5 bg-green-900/30 text-green-300 text-sm rounded">[{s}]</span>)}</div>
                            </div>
                        </div>
                    )
                });
                // Experience
                newHistory.push({
                    type: 'component',
                    component: (
                        <div className="mt-2 border-l-2 border-green-500 pl-4">
                            <h3 className="text-xl font-bold">Junior Java Developer @ Nectar IT</h3>
                            <p className="text-sm opacity-70 mb-2">June 2025 - Present</p>
                            <ul className="list-disc list-inside space-y-1 mb-2">
                                <li>Develop scalable Java apps with Spring Boot</li>
                                <li>Implement Neo4j & Solr database solutions</li>
                                <li>CI/CD Pipeline configuration & deployment</li>
                            </ul>
                            <div className="flex gap-2">
                                <span className="text-xs border border-green-500 px-1">Java</span>
                                <span className="text-xs border border-green-500 px-1">AWS</span>
                                <span className="text-xs border border-green-500 px-1">Spring Boot</span>
                            </div>
                        </div>
                    )
                });
                // Project
                newHistory.push({
                    type: 'component',
                    component: (
                        <div className="mt-2 p-4 bg-green-900/10 border border-green-500">
                            <h3 className="text-xl font-bold mb-1">E-Commerce Web Application</h3>
                            <p className="mb-2 italic">Full-stack platform with secure auth & payments.</p>
                            <div className="mb-2">
                                <span className="font-bold text-green-300">Features: </span>
                                JWT Auth, Stripe Payment, Cart Management
                            </div>
                            <div className="flex gap-2 text-sm">
                                <span className="bg-green-700/50 px-2 py-0.5 rounded">Node.js</span>
                                <span className="bg-green-700/50 px-2 py-0.5 rounded">React</span>
                                <span className="bg-green-700/50 px-2 py-0.5 rounded">PostgreSQL</span>
                            </div>
                        </div>
                    )
                });
                // Contact
                newHistory.push({
                    type: 'output',
                    content: 'Email: livishkumarlk83@gmail.com\nPhone: +91 9363254736\nLinkedIn: linkedin.com/in/livishkumar53716728a'
                });
                break;
            case 'about':
                newHistory.push({
                    type: 'component',
                    component: (
                        <div className="p-4 border border-green-500/30 rounded bg-black/50">
                            <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><User size={20} /> Professional Summary</h3>
                            <p className="mb-2">Dedicated Computer Science Engineering graduate with expertise in:</p>
                            <ul className="list-disc list-inside mb-2 pl-4">
                                <li>Software Development</li>
                                <li>Data Science</li>
                                <li>IoT Projects</li>
                            </ul>
                            <div className="grid grid-cols-3 gap-4 mt-4 text-center">
                                <div className="border border-green-500 p-2">
                                    <div className="text-2xl font-bold">7.5</div>
                                    <div className="text-xs">CGPA</div>
                                </div>
                                <div className="border border-green-500 p-2">
                                    <div className="text-2xl font-bold">6+</div>
                                    <div className="text-xs">Month's</div>
                                </div>
                                <div className="border border-green-500 p-2">
                                    <div className="text-2xl font-bold">15+</div>
                                    <div className="text-xs">Techs</div>
                                </div>
                            </div>
                        </div>
                    )
                });
                break;
            case 'skills':
                newHistory.push({
                    type: 'component',
                    component: (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                            <div className="border border-green-500/50 p-3">
                                <h4 className="border-b border-green-500/50 mb-2 font-bold flex items-center gap-2"><Globe size={16} /> Frontend</h4>
                                <div className="flex flex-wrap gap-2">{skills.frontend.map(s => <span key={s} className="px-2 py-0.5 bg-green-900/30 text-green-300 text-sm rounded">[{s}]</span>)}</div>
                            </div>
                            <div className="border border-green-500/50 p-3">
                                <h4 className="border-b border-green-500/50 mb-2 font-bold flex items-center gap-2"><Server size={16} /> Backend</h4>
                                <div className="flex flex-wrap gap-2">{skills.backend.map(s => <span key={s} className="px-2 py-0.5 bg-green-900/30 text-green-300 text-sm rounded">[{s}]</span>)}</div>
                            </div>
                            <div className="border border-green-500/50 p-3">
                                <h4 className="border-b border-green-500/50 mb-2 font-bold flex items-center gap-2"><Database size={16} /> Database</h4>
                                <div className="flex flex-wrap gap-2">{skills.database.map(s => <span key={s} className="px-2 py-0.5 bg-green-900/30 text-green-300 text-sm rounded">[{s}]</span>)}</div>
                            </div>
                            <div className="border border-green-500/50 p-3">
                                <h4 className="border-b border-green-500/50 mb-2 font-bold flex items-center gap-2"><Terminal size={16} /> DevOps</h4>
                                <div className="flex flex-wrap gap-2">{skills.devops.map(s => <span key={s} className="px-2 py-0.5 bg-green-900/30 text-green-300 text-sm rounded">[{s}]</span>)}</div>
                            </div>
                        </div>
                    )
                });
                break;
            case 'exp':
                newHistory.push({
                    type: 'component',
                    component: (
                        <div className="mt-2 border-l-2 border-green-500 pl-4">
                            <h3 className="text-xl font-bold">Junior Java Developer @ Nectar IT</h3>
                            <p className="text-sm opacity-70 mb-2">June 2025 - Present</p>
                            <ul className="list-disc list-inside space-y-1 mb-2">
                                <li>Develop scalable Java apps with Spring Boot</li>
                                <li>Implement Neo4j & Solr database solutions</li>
                                <li>CI/CD Pipeline configuration & deployment</li>
                            </ul>
                            <div className="flex gap-2">
                                <span className="text-xs border border-green-500 px-1">Java</span>
                                <span className="text-xs border border-green-500 px-1">AWS</span>
                                <span className="text-xs border border-green-500 px-1">Spring Boot</span>
                            </div>
                        </div>
                    )
                });
                break;
            case 'project':
                newHistory.push({
                    type: 'component',
                    component: (
                        <div className="mt-2 p-4 bg-green-900/10 border border-green-500">
                            <h3 className="text-xl font-bold mb-1">E-Commerce Web Application</h3>
                            <p className="mb-2 italic">Full-stack platform with secure auth & payments.</p>
                            <div className="mb-2">
                                <span className="font-bold text-green-300">Features: </span>
                                JWT Auth, Stripe Payment, Cart Management
                            </div>
                            <div className="flex gap-2 text-sm">
                                <span className="bg-green-700/50 px-2 py-0.5 rounded">Node.js</span>
                                <span className="bg-green-700/50 px-2 py-0.5 rounded">React</span>
                                <span className="bg-green-700/50 px-2 py-0.5 rounded">PostgreSQL</span>
                            </div>
                        </div>
                    )
                });
                break;
            case 'contact':
                newHistory.push({
                    type: 'output',
                    content: 'Email: livishkumarlk83@gmail.com\nPhone: +91 9363254736\nLinkedIn: linkedin.com/in/livishkumar53716728a'
                });
                break;
            case 'neofetch':
                newHistory.push({
                    type: 'component',
                    component: (
                        <div className="flex gap-6 mt-4 font-mono text-sm">
                            <div className="hidden sm:block text-green-500">
                                <pre>{`
       .---.
      /     \\
      |  O  |
      \\     /
       '---' 
   .---'   '---.
  /             \\
 |   LIVISH OS   |
  \\             /
   '-----------'
                `}</pre>
                            </div>
                            <div>
                                <div><span className="text-green-300 font-bold">livish</span>@<span className="text-green-300 font-bold">portfolio</span></div>
                                <div>----------------</div>
                                <div><span className="font-bold text-green-300">Name</span>: Livish Kumar</div>
                                <div><span className="font-bold text-green-300">OS</span>: LivishOS (Linux Based)</div>
                                <div><span className="font-bold text-green-300">Host</span>: Web Browser</div>
                                <div><span className="font-bold text-green-300">Kernel</span>: React 19.0.0</div>
                                <div><span className="font-bold text-green-300">Uptime</span>: Always On</div>
                                <div><span className="font-bold text-green-300">Packages</span>: 15 (npm)</div>
                                <div><span className="font-bold text-green-300">Shell</span>: ZSH (Simulated)</div>
                                <div><span className="font-bold text-green-300">Theme</span>: Hacker Green</div>
                                <div><span className="font-bold text-green-300">CPU</span>: Full Stack Developer Brain</div>
                                <div><span className="font-bold text-green-300">Memory</span>: Infinite Learning Capacity</div>
                                <div className="mt-2 flex gap-1">
                                    <div className="w-3 h-3 bg-black"></div>
                                    <div className="w-3 h-3 bg-red-500"></div>
                                    <div className="w-3 h-3 bg-green-500"></div>
                                    <div className="w-3 h-3 bg-yellow-500"></div>
                                    <div className="w-3 h-3 bg-blue-500"></div>
                                    <div className="w-3 h-3 bg-purple-500"></div>
                                    <div className="w-3 h-3 bg-cyan-500"></div>
                                    <div className="w-3 h-3 bg-white"></div>
                                </div>
                            </div>
                        </div>
                    )
                });
                break;
            case '':
                break;
            default:
                newHistory.push({ type: 'error', content: `Command not found: ${cmd}. Type "help" for a list of commands.` });
        }

        setHistory(newHistory);
        setInput('');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleCommand(input);
        }
    };

    useEffect(() => {
        const displayInit = async () => {
            setTimeout(() => handleCommand('neofetch'), 500);
        }
        displayInit();
    }, [])

    return (
        <div className="min-h-screen bg-[#0c0c0c] text-[#00ff00] p-4 font-mono selection:bg-green-900 selection:text-white">
            {/* Top Bar - Gnome/Unity style */}
            <div className="fixed top-0 left-0 w-full h-8 bg-[#1a1a1a] border-b border-[#333] flex items-center justify-between px-4 z-50">
                <div className="flex items-center gap-4 text-xs">
                    <span className="font-bold">Applications</span>
                    <span className="opacity-70">Places</span>
                    <span className="opacity-70">System</span>
                </div>
                <div className="text-xs opacity-70">
                    {new Date().toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: 'numeric' })}
                </div>
                <div className="flex items-center gap-3 text-xs">
                    <span>📶</span>
                    <span>🔊</span>
                    <span>🔋</span>
                </div>
            </div>

            <div className="mt-12 max-w-5xl mx-auto">
                {/* Terminal Window */}
                <div className="w-full bg-[#0c0c0c] border border-[#333] rounded-lg shadow-[0_0_20px_rgba(0,255,0,0.1)] overflow-hidden">
                    {/* Terminal Header */}
                    <div className="bg-[#1a1a1a] h-8 flex items-center px-4 border-b border-[#333] justify-between">
                        <div className="flex items-center gap-2">
                            <Terminal size={14} className="opacity-50" />
                            <span className="text-xs opacity-70">livish@portfolio: ~</span>
                        </div>
                        <div className="flex gap-2">
                            <Minimize2 size={12} className="opacity-50 hover:opacity-100 cursor-pointer" />
                            <Maximize2 size={12} className="opacity-50 hover:opacity-100 cursor-pointer" />
                            <X size={12} className="opacity-50 hover:opacity-100 cursor-pointer text-red-500" />
                        </div>
                    </div>

                    {/* Terminal Content */}
                    <div className="p-4 sm:p-6 min-h-[70vh] overflow-y-auto font-mono text-sm sm:text-base" style={{ scrollBehavior: 'smooth' }}>
                        {history.map((entry, index) => {
                            if (entry.type === 'input') return (
                                <div key={index} className="mb-1">
                                    <span className="text-green-500 font-bold">livish@portfolio</span>
                                    <span className="text-white">:</span>
                                    <span className="text-blue-500 font-bold">~</span>
                                    <span className="text-white">$</span> <span className="text-gray-100">{entry.content}</span>
                                </div>
                            );
                            if (entry.type === 'output') return (
                                <div key={index} className="mb-4 whitespace-pre-wrap text-green-400/90">{entry.content}</div>
                            );
                            if (entry.type === 'component') return (
                                <div key={index} className="mb-4">{entry.component}</div>
                            );
                            if (entry.type === 'error') return (
                                <div key={index} className="mb-4 text-red-500">{entry.content}</div>
                            );
                            if (entry.type === 'system') return (
                                <div key={index} className="mb-1 opacity-50">{entry.content}</div>
                            );
                            return null;
                        })}

                        {/* Input Area */}
                        <div className="flex items-center gap-2 mt-2">
                            <span className="text-green-500 font-bold">livish@portfolio</span>
                            <span className="text-white">:</span>
                            <span className="text-blue-500 font-bold">~</span>
                            <span className="text-white">$</span>
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                className="bg-transparent border-none outline-none text-white flex-1 caret-green-500"
                                autoFocus
                                placeholder="Type 'help'..."
                            />
                        </div>
                    </div>
                </div>

                <div className="mt-4 text-center text-xs opacity-30">
                    Running on React v19.0.0 | Vite v7.2.4 | Tailwind v4.0
                </div>
            </div>
        </div>
    );
}
