import React, { useState, useEffect, useRef } from 'react';

// --- Inline SVG Icons (Replaces lucide-react) ---
const Play = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>);
const Pause = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>);
const RotateCcw = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>);
const Plus = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>);
const Settings = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1 0-2l.15-.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle></svg>);
const Trash2 = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>);
const Target = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>);
const Brain = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.9-3.35 2.5 2.5 0 0 1-2.07-4.32 2.5 2.5 0 0 1 2.08-4.32 2.5 2.5 0 0 1 2.9-3.35A2.5 2.5 0 0 1 9.5 2z"></path><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.9-3.35 2.5 2.5 0 0 0 2.07-4.32 2.5 2.5 0 0 0-2.08-4.32 2.5 2.5 0 0 0-2.9-3.35A2.5 2.5 0 0 0 14.5 2z"></path></svg>);
const CheckSquare = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>);
const Timer = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="20.39" y1="3.61" x2="18.98" y2="5.02"></line><line x1="5.02" y1="18.98" x2="3.61" y2="20.39"></line><line x1="23" y1="12" x2="21" y2="12"></line><line x1="3" y1="12" x2="1" y2="12"></line><line x1="20.39" y1="20.39" x2="18.98" y2="18.98"></line><line x1="5.02" y1="5.02" x2="3.61" y2="3.61"></line><circle cx="12" cy="12" r="10"></circle></svg>);
const FileCode = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline><path d="m10 13-2 2 2 2"></path><path d="m14 17 2-2-2-2"></path></svg>);
const X = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>);

const DigitalDeclutterDashboard = () => {
    // --- STATE MANAGEMENT ---
    const [focusMinutes, setFocusMinutes] = useState(25);
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isActive, setIsActive] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const intervalRef = useRef(null);
    const [focusedUrl, setFocusedUrl] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [boards, setBoards] = useState([]);
    const [showBoardModal, setShowBoardModal] = useState(false);
    const [newBoardTitle, setNewBoardTitle] = useState('');
    const [routines, setRoutines] = useState([]);
    const [showRoutineModal, setShowRoutineModal] = useState(false);
    const [newRoutineTitle, setNewRoutineTitle] = useState('');
    const [currentPrompt, setCurrentPrompt] = useState('');
    const [showPrompt, setShowPrompt] = useState(false);
    const [activeTab, setActiveTab] = useState('focus');
    const focusContainerRef = useRef(null);

    // --- STATIC DATA ---
    const mentalResetPrompts = ["Take 3 deep breaths...", "Stand up and stretch...", "Close unnecessary browser tabs...", "Write down one thing you're grateful for...", "Look away from your screen for 20 seconds...", "Drink a full glass of water..."];
    const predefinedRoutines = [
        { id: 'predefined-1', title: "5-Minute Digital Cleanup", tasks: [{ id: 1, text: "Close unnecessary browser tabs", completed: false }, { id: 2, text: "Clear downloads folder", completed: false }, { id: 3, text: "Empty trash/recycle bin", completed: false }], isPredefined: true },
        { id: 'predefined-2', title: "Focus Environment Setup", tasks: [{ id: 4, text: "Turn off non-essential notifications", completed: false }, { id: 5, text: "Close social media apps", completed: false }], isPredefined: true },
    ];

    // --- LOCALSTORAGE & EFFECTS ---
    useEffect(() => {
        const savedBoards = JSON.parse(localStorage.getItem('declutter-boards')) || [];
        setBoards(savedBoards);
        const savedRoutines = JSON.parse(localStorage.getItem('declutter-routines')) || predefinedRoutines;
        setRoutines(savedRoutines);
    }, []);

    useEffect(() => { localStorage.setItem('declutter-boards', JSON.stringify(boards)); }, [boards]);
    useEffect(() => { localStorage.setItem('declutter-routines', JSON.stringify(routines)); }, [routines]);

    useEffect(() => {
        if (isActive && !isPaused) {
            intervalRef.current = setInterval(() => {
                setTimeLeft(time => {
                    if (time <= 1) {
                        clearInterval(intervalRef.current);
                        setIsActive(false);
                        triggerMentalReset();
                        return focusMinutes * 60;
                    }
                    return time - 1;
                });
            }, 1000);
        } else {
            clearInterval(intervalRef.current);
        }
        return () => clearInterval(intervalRef.current);
    }, [isActive, isPaused, focusMinutes]);
    
    // --- FULLSCREEN EFFECTS ---
    useEffect(() => {
        const element = focusContainerRef.current;
        if (focusedUrl && element && !document.fullscreenElement) {
            element.requestFullscreen().catch(err => {
                console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
            });
        }
    }, [focusedUrl]);

    useEffect(() => {
        const handleFullscreenChange = () => {
            if (!document.fullscreenElement) {
                setFocusedUrl(null);
            }
        };
        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
    }, []);

    // --- FUNCTIONS ---
    // Timer
    const handleTimeChange = (minutes) => {
        const newMinutes = Math.max(1, minutes || 1);
        setFocusMinutes(newMinutes);
        setTimeLeft(newMinutes * 60);
        if (isActive) { setIsActive(false); setIsPaused(false); }
    };
    const toggleTimer = () => { if (!isActive) { setIsActive(true); setIsPaused(false); } else { setIsPaused(!isPaused); } };
    const resetTimer = () => { setIsActive(false); setIsPaused(false); setTimeLeft(focusMinutes * 60); };
    const formatTime = (seconds) => `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;

    // Universal Focus Box
    const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
    const handleDragLeave = () => setIsDragging(false);
    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            const fileUrl = URL.createObjectURL(file);
            setFocusedUrl(fileUrl);
        } else {
            let url = e.dataTransfer.getData('text/uri-list') || e.dataTransfer.getData('text/plain');
            if (url && (url.startsWith('http://') || url.startsWith('https://'))) {
                setFocusedUrl(url);
            } else {
                console.error('Dropped content is not a valid file or URL.');
            }
        }
    };

    // Mental Reset
    const triggerMentalReset = () => { setCurrentPrompt(mentalResetPrompts[Math.floor(Math.random() * mentalResetPrompts.length)]); setShowPrompt(true); };

    // Boards
    const addBoard = () => { if (newBoardTitle.trim()) { setBoards([...boards, { id: Date.now(), title: newBoardTitle, items: [], color: `hsl(${Math.random() * 360}, 70%, 85%)` }]); setNewBoardTitle(''); setShowBoardModal(false); } };
    const deleteBoard = (boardId) => setBoards(boards.filter(b => b.id !== boardId));
    const addItemToBoard = (boardId, text) => { if (text.trim()) { setBoards(boards.map(b => b.id === boardId ? { ...b, items: [...b.items, { id: Date.now(), text, completed: false }] } : b)); } };
    const toggleItemComplete = (boardId, itemId) => setBoards(boards.map(b => b.id === boardId ? { ...b, items: b.items.map(i => i.id === itemId ? { ...i, completed: !i.completed } : i) } : b));

    // Routines
    const addRoutine = () => { if (newRoutineTitle.trim()) { setRoutines([...routines, { id: Date.now(), title: newRoutineTitle, tasks: [], isPredefined: false }]); setNewRoutineTitle(''); setShowRoutineModal(false); } };
    const deleteRoutine = (routineId) => setRoutines(routines.filter(r => r.id !== routineId));
    const addTaskToRoutine = (routineId, text) => { if (text.trim()) { setRoutines(routines.map(r => r.id === routineId ? { ...r, tasks: [...r.tasks, { id: Date.now(), text, completed: false }] } : r)); } };
    const toggleRoutineTask = (routineId, taskId) => setRoutines(routines.map(r => r.id === routineId ? { ...r, tasks: r.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t) } : r));

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 text-white relative overflow-hidden font-sans">
            <div className="absolute inset-0 opacity-10"><div className="absolute top-10 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div><div className="absolute top-40 right-10 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse [animation-delay:2s]"></div><div className="absolute -bottom-20 left-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse [animation-delay:4s]"></div></div>
            <div className="relative z-10 container mx-auto px-4 py-8">
                <div className="text-center mb-12"><h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">Digital Declutter Dashboard</h1><p className="text-lg md:text-xl text-gray-300">Your privacy-first focus & productivity companion</p></div>
                <div className="flex justify-center mb-8"><div className="bg-black/30 backdrop-blur-md rounded-full p-2 flex flex-wrap justify-center gap-2">
                    {[{ id: 'focus', label: 'Focus', icon: Timer }, { id: 'boards', label: 'Boards', icon: Target }, { id: 'routines', label: 'Routines', icon: Settings }].map(tab => <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`px-4 py-2 md:px-6 md:py-3 rounded-full font-medium transition-all duration-300 flex items-center space-x-2 text-sm md:text-base ${activeTab === tab.id ? 'bg-gradient-to-r from-cyan-500 to-purple-500 shadow-lg shadow-purple-500/25' : 'hover:bg-white/10'}`}><tab.icon className="w-4 h-4" /><span>{tab.label}</span></button>)}
                </div></div>

                {activeTab === 'focus' && (<div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-black/30 backdrop-blur-md rounded-3xl p-8">
                        <div className="text-center">
                            <div className="text-7xl md:text-8xl font-mono font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">{formatTime(timeLeft)}</div>
                            <div className="flex justify-center items-center gap-4 mb-6"><span className="text-gray-300">Set Timer (minutes):</span><input type="number" value={focusMinutes} onChange={(e) => handleTimeChange(parseInt(e.target.value))} className="w-24 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white text-center text-lg focus:outline-none focus:border-cyan-400" min="1" /></div>
                            <div className="flex justify-center flex-wrap gap-4 mb-8">
                                <button onClick={toggleTimer} className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 px-8 py-4 rounded-full font-bold flex items-center space-x-2 transform hover:scale-105 transition-all duration-200">{isActive && !isPaused ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}<span>{isActive ? (isPaused ? 'Resume' : 'Pause') : 'Start'}</span></button>
                                <button onClick={resetTimer} className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 px-8 py-4 rounded-full font-bold flex items-center space-x-2 transform hover:scale-105 transition-all duration-200"><RotateCcw className="w-5 h-5" /><span>Reset</span></button>
                            </div>
                            <button onClick={triggerMentalReset} className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 px-6 py-3 rounded-full font-medium flex items-center space-x-2 mx-auto"><Brain className="w-4 h-4" /><span>Mental Reset</span></button>
                        </div>
                    </div>
                    <div className="bg-black/30 backdrop-blur-md rounded-3xl p-8 flex flex-col justify-center text-center">
                        <h2 className="text-3xl font-bold mb-4">Universal Focus Box</h2>
                        <div onDragOver={handleDragOver} onDrop={handleDrop} onDragLeave={handleDragLeave} className={`border-4 border-dashed rounded-2xl p-8 transition-all duration-300 flex flex-col items-center justify-center ${isDragging ? 'border-cyan-400 bg-white/10 scale-105' : 'border-white/20'}`}>
                            <FileCode className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                            <p className="text-gray-300">Drag & Drop a website link or a local file (PDF, image, etc.) here for full-screen focus.</p>
                        </div>
                    </div>
                </div>)}

                {activeTab === 'boards' && (<div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4"><h2 className="text-3xl font-bold">Your Vision Boards</h2><button onClick={() => setShowBoardModal(true)} className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 px-6 py-3 rounded-full font-medium flex items-center space-x-2"><Plus className="w-4 h-4" /><span>New Board</span></button></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{boards.map(board => (<div key={board.id} className="bg-black/30 backdrop-blur-md rounded-2xl p-6 border-2 border-transparent hover:border-white/20" style={{ backgroundColor: board.color + '20' }}><div className="flex justify-between items-center mb-4"><h3 className="text-xl font-bold">{board.title}</h3><button onClick={() => deleteBoard(board.id)} className="text-red-400 hover:text-red-300 p-1"><Trash2 className="w-4 h-4" /></button></div><div className="space-y-2 mb-4">{board.items.map(item => (<div key={item.id} onClick={() => toggleItemComplete(board.id, item.id)} className={`p-3 rounded-lg cursor-pointer ${item.completed ? 'bg-green-500/30 line-through text-green-300' : 'bg-white/10 hover:bg-white/20'}`}>{item.text}</div>))}</div><input type="text" placeholder="Add new item..." className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400" onKeyPress={e => { if (e.key === 'Enter' && e.target.value) { addItemToBoard(board.id, e.target.value); e.target.value = ''; }}} /></div>))}</div>
                </div>)}

                {activeTab === 'routines' && (<div className="max-w-5xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4"><h2 className="text-3xl font-bold">Your Routines</h2><button onClick={() => setShowRoutineModal(true)} className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 px-6 py-3 rounded-full font-medium flex items-center space-x-2"><Plus className="w-4 h-4" /><span>New Routine</span></button></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{routines.map(routine => (<div key={routine.id} className="bg-black/30 backdrop-blur-md rounded-2xl p-6"><div className="flex justify-between items-center mb-4"><h3 className="text-xl font-bold text-cyan-400">{routine.title}</h3>{!routine.isPredefined && (<button onClick={() => deleteRoutine(routine.id)} className="text-red-400 hover:text-red-300 p-1"><Trash2 className="w-4 h-4" /></button>)}</div><div className="space-y-3 mb-4">{routine.tasks.map(task => (<div key={task.id} onClick={() => toggleRoutineTask(routine.id, task.id)} className={`p-3 rounded-lg cursor-pointer flex items-center space-x-3 ${task.completed ? 'bg-green-500/30 text-green-300' : 'bg-white/10 hover:bg-white/20'}`}><div className={`w-5 h-5 rounded border-2 flex-shrink-0 flex items-center justify-center ${task.completed ? 'bg-green-500 border-green-500' : 'border-white/40'}`}>{task.completed && <CheckSquare className="w-3 h-3 text-white" />}</div><span className={task.completed ? 'line-through' : ''}>{task.text}</span></div>))}</div><input type="text" placeholder="Add a task..." className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400" onKeyPress={(e) => { if (e.key === 'Enter' && e.target.value) { addTaskToRoutine(routine.id, e.target.value); e.target.value = ''; }}}/></div>))}</div>
                </div>)}

                {/* --- Modals --- */}
                {focusedUrl && (<div ref={focusContainerRef} className="fixed inset-0 bg-black z-50 flex flex-col"><div className="flex justify-end p-2 bg-black"><button onClick={() => { if (document.fullscreenElement) { document.exitFullscreen(); } }} className="bg-red-500 hover:bg-red-600 text-white rounded-full p-3 flex items-center space-x-2"><X className="w-6 h-6" /><span>Exit Focus Mode</span></button></div><iframe src={focusedUrl} className="w-full h-full border-0" title="Focused Content"></iframe></div>)}
                {showPrompt && (<div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"><div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl p-8 text-center max-w-md mx-4"><h3 className="text-2xl font-bold mb-4">🧠 Mental Reset</h3><p className="text-lg mb-6">{currentPrompt}</p><button onClick={() => setShowPrompt(false)} className="bg-white/20 hover:bg-white/30 px-6 py-3 rounded-full font-medium">Got it!</button></div></div>)}
                {showBoardModal && (<div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"><div className="bg-black/60 backdrop-blur-md rounded-3xl p-8 max-w-md mx-4 w-full"><h3 className="text-2xl font-bold mb-4">Create New Board</h3><input type="text" value={newBoardTitle} onChange={(e) => setNewBoardTitle(e.target.value)} placeholder="Board title..." className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 mb-6" onKeyPress={(e) => e.key === 'Enter' && addBoard()} /><div className="flex space-x-4"><button onClick={addBoard} className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-500 py-3 rounded-lg font-medium">Create</button><button onClick={() => {setShowBoardModal(false); setNewBoardTitle('');}} className="flex-1 bg-white/10 hover:bg-white/20 py-3 rounded-lg font-medium">Cancel</button></div></div></div>)}
                {showRoutineModal && (<div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"><div className="bg-black/60 backdrop-blur-md rounded-3xl p-8 max-w-md mx-4 w-full"><h3 className="text-2xl font-bold mb-4">Create New Routine</h3><input type="text" value={newRoutineTitle} onChange={(e) => setNewRoutineTitle(e.target.value)} placeholder="Routine title..." className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 mb-6" onKeyPress={(e) => e.key === 'Enter' && addRoutine()} /><div className="flex space-x-4"><button onClick={addRoutine} className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-500 py-3 rounded-lg font-medium">Create</button><button onClick={() => {setShowRoutineModal(false); setNewRoutineTitle('');}} className="flex-1 bg-white/10 hover:bg-white/20 py-3 rounded-lg font-medium">Cancel</button></div></div></div>)}
            </div>
        </div>
    );
};

export default DigitalDeclutterDashboard;
