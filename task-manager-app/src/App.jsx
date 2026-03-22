// src/App.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { Sun, Moon, Menu, LogOut } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import TasksView from './components/TasksView';
import NotesView from './components/NotesView';
import CalendarView from './components/CalendarView';
import TaskModal from './components/TaskModal';
import NoteModal from './components/NoteModal';
import SearchBar from './components/SearchBar';
import LoginPage from './components/LoginPage';
import { useLocalStorage } from './hooks/useLocalStorage';
import { categories } from './data/categories';

const App = () => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('tm_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [notes, setNotes] = useLocalStorage('notes', []);
  const [todos, setTodos] = useLocalStorage('todos', []);
  const [darkMode, setDarkMode] = useLocalStorage('darkMode', false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('task');
  const [editingItem, setEditingItem] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('created');
  const [filterBy, setFilterBy] = useState('all');
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogin = (userData) => setUser(userData);

  const handleLogout = () => {
    localStorage.removeItem('tm_user');
    setUser(null);
    setShowUserMenu(false);
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} darkMode={darkMode} />;
  }

  const themeClasses = darkMode
    ? 'bg-gray-900 text-white'
    : 'bg-gradient-to-br from-rose-50 via-rose-100 to-pink-50';

  const handleModalClose = () => { setShowModal(false); setEditingItem(null); };
  const handleNewTask = () => { setModalType('task'); setEditingItem(null); setShowModal(true); };
  const handleNewNote = () => { setModalType('note'); setEditingItem(null); setShowModal(true); };

  const appProps = {
    notes, setNotes, todos, setTodos, darkMode,
    selectedCategory, setSelectedCategory, searchTerm,
    sortBy, setSortBy, filterBy, setFilterBy,
    viewMode, setViewMode, editingItem, setEditingItem,
    showModal, setShowModal, modalType, setModalType,
    activeTab, setActiveTab, setSidebarOpen,
  };

  return (
    <div className={`min-h-screen transition-all duration-300 ${themeClasses}`}>
      <div className="max-w-7xl mx-auto">
        <nav className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white/80 backdrop-blur-lg border-gray-200'} border-b sticky top-0 z-40 transition-all duration-300 rounded-b-2xl`}>
          <div className="px-4 lg:px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 rounded-xl hover:bg-rose-100 transition-colors">
                  <Menu className="h-6 w-6" />
                </button>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-rose-700 via-rose-500 to-pink-400 bg-clip-text text-transparent">
                  Tasks & Notes
                </h1>
              </div>
              <div className="flex items-center gap-3">
                <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} darkMode={darkMode} />
                <button onClick={() => setDarkMode(!darkMode)} className={`p-2 rounded-xl transition-colors ${darkMode ? 'hover:bg-gray-700 text-yellow-400' : 'hover:bg-rose-100 text-gray-600'}`}>
                  {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </button>
                <button onClick={handleNewTask} className="px-4 py-2 bg-gradient-to-r from-rose-600 via-rose-500 to-pink-500 text-white rounded-xl hover:shadow-lg transition-all duration-200 flex items-center gap-2">
                  <span className="text-xl">+</span>
                  <span className="hidden sm:inline">New Task</span>
                </button>
                <div className="relative">
                  <button onClick={() => setShowUserMenu(!showUserMenu)} className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-colors ${darkMode ? 'hover:bg-gray-700 text-gray-200' : 'hover:bg-rose-50 text-gray-700'}`}>
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-rose-500 to-pink-400 flex items-center justify-center text-white text-xs font-bold">
                      {user.name?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <span className="hidden sm:inline text-sm font-medium">{user.name}</span>
                  </button>
                  {showUserMenu && (
                    <div className={`absolute right-0 mt-2 w-48 rounded-2xl shadow-xl border py-2 z-50 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
                      <div className={`px-4 py-2 border-b ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                        <p className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{user.name}</p>
                        <p className={`text-xs truncate ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{user.email}</p>
                      </div>
                      <button onClick={handleLogout} className={`w-full flex items-center gap-2 px-4 py-2 text-sm transition-colors ${darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-600 hover:bg-rose-50 hover:text-rose-600'}`}>
                        <LogOut className="h-4 w-4" /> Sign out
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </nav>

        <div className="flex">
          <Sidebar {...appProps} sidebarOpen={sidebarOpen} categories={categories} />
          <main className="flex-1 lg:ml-0 transition-all duration-300">
            {activeTab === 'dashboard' && <Dashboard {...appProps} onNewTask={handleNewTask} onNewNote={handleNewNote} />}
            {activeTab === 'tasks' && <TasksView {...appProps} />}
            {activeTab === 'notes' && <NotesView {...appProps} />}
            {activeTab === 'calendar' && <CalendarView {...appProps} />}
          </main>
        </div>

        {showModal && modalType === 'task' && <TaskModal {...appProps} onClose={handleModalClose} categories={categories} />}
        {showModal && modalType === 'note' && <NoteModal {...appProps} onClose={handleModalClose} />}
        {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />}
        {showUserMenu && <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />}
      </div>
    </div>
  );
};

export default App;
