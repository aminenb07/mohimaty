import { useState, useCallback, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTaskStore } from './hooks/useTaskStore';
import { useFocusMode } from './hooks/useFocusMode';
import { useHabits } from './hooks/useHabits';
import { useTheme } from './hooks/useTheme';
import { useTaskFilters } from './hooks/useTaskFilters';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import type { ViewMode, Task } from './types';

import TopBar from './components/TopBar';
import ProgressBar from './components/ProgressBar';
import StatsOverview from './components/StatsOverview';
import HighlightOfTheDay from './components/HighlightOfTheDay';
import FilterBar from './components/FilterBar';
import KanbanBoard from './components/KanbanBoard';
import ListView from './components/ListView';
import CalendarView from './components/CalendarView';
import HabitSection from './components/HabitSection';
import AddTaskModal from './components/AddTaskModal';
import FocusMode from './components/FocusMode';
import TaskDrawer from './components/TaskDrawer';
import CommandPalette from './components/CommandPalette';

export default function App() {
  const store = useTaskStore();
  const focus = useFocusMode();
  const habits = useHabits();
  const { theme, toggleTheme } = useTheme();

  const [currentView, setCurrentView] = useState<ViewMode>(() => {
    try {
      const saved = localStorage.getItem('mohimaty-view');
      if (saved === 'kanban' || saved === 'list' || saved === 'calendar') return saved;
    } catch { /* ignore */ }
    return 'kanban';
  });
  const [showAddModal, setShowAddModal] = useState(false);
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [drawerTask, setDrawerTask] = useState<Task | null>(null);

  // Persist view
  const handleViewChange = useCallback((view: ViewMode) => {
    setCurrentView(view);
    localStorage.setItem('mohimaty-view', view);
  }, []);

  // Filter tasks
  const filters = useTaskFilters(store.tasks);

  // Filtered by column
  const filteredTodayTasks = useMemo(
    () => filters.filteredTasks.filter(t => t.column === 'today'),
    [filters.filteredTasks]
  );
  const filteredBacklogTasks = useMemo(
    () => filters.filteredTasks.filter(t => t.column === 'backlog'),
    [filters.filteredTasks]
  );
  const filteredDoneTasks = useMemo(
    () => filters.filteredTasks.filter(t => t.column === 'done'),
    [filters.filteredTasks]
  );

  // Focus target
  const focusTarget = store.highlight || store.todayTasks[0];
  const hasFocusTarget = !!focusTarget;

  const handleEnterFocus = useCallback(() => {
    if (focusTarget) focus.enterFocusMode(focusTarget.id);
  }, [focusTarget, focus]);

  const handleFocusOnTask = useCallback((taskId: string) => {
    focus.enterFocusMode(taskId);
  }, [focus]);

  const handleFocusComplete = useCallback(() => {
    if (focus.focusTaskId) store.completeTask(focus.focusTaskId);
    focus.exitFocusMode();
  }, [focus, store]);

  const handleClearHighlight = useCallback(() => {
    if (store.highlight) store.setHighlight(store.highlight.id);
  }, [store]);

  const handleOpenTask = useCallback((task: Task) => {
    setDrawerTask(task);
  }, []);

  const handleSelectFromPalette = useCallback((task: Task) => {
    setDrawerTask(task);
  }, []);

  // Keep drawer task synced with store
  const syncedDrawerTask = useMemo(() => {
    if (!drawerTask) return null;
    return store.tasks.find(t => t.id === drawerTask.id) || null;
  }, [drawerTask, store.tasks]);

  // Focus task
  const focusTask = store.tasks.find(t => t.id === focus.focusTaskId);

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onCommandPalette: useCallback(() => setShowCommandPalette(prev => !prev), []),
    onNewTask: useCallback(() => setShowAddModal(true), []),
    onEscape: useCallback(() => {
      if (showCommandPalette) setShowCommandPalette(false);
      else if (showAddModal) setShowAddModal(false);
      else if (drawerTask) setDrawerTask(null);
    }, [showCommandPalette, showAddModal, drawerTask]),
    onToggleTheme: toggleTheme,
  });

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg-primary)' }}>
      <div className="max-w-7xl mx-auto pb-16">
        {/* TopBar */}
        <TopBar
          streak={store.streak}
          currentView={currentView}
          onViewChange={handleViewChange}
          theme={theme}
          onToggleTheme={toggleTheme}
          onAddTask={() => setShowAddModal(true)}
          onEnterFocus={handleEnterFocus}
          onOpenCommandPalette={() => setShowCommandPalette(true)}
          hasFocusTarget={hasFocusTarget}
        />

        {/* Main Content */}
        <div className="px-4 sm:px-8 space-y-5">
          {/* Stats + Progress Row */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-5">
            <div className="space-y-4">
              <ProgressBar
                progress={store.progress}
                completed={store.todayCompleted}
                total={store.todayTotal}
              />
              <HighlightOfTheDay
                task={store.highlight}
                onClear={handleClearHighlight}
              />
            </div>
            <div className="hidden lg:block w-full lg:w-[340px]">
              <StatsOverview
                todayCompleted={store.todayCompleted}
                todayTotal={store.todayTotal}
                streak={store.streak}
                habitsCompletedToday={habits.totalCompletedToday}
                totalHabits={habits.totalHabits}
              />
            </div>
          </div>

          {/* Mobile Stats */}
          <div className="lg:hidden">
            <StatsOverview
              todayCompleted={store.todayCompleted}
              todayTotal={store.todayTotal}
              streak={store.streak}
              habitsCompletedToday={habits.totalCompletedToday}
              totalHabits={habits.totalHabits}
            />
          </div>

          {/* Filter Bar */}
          {currentView !== 'calendar' && (
            <FilterBar
              searchQuery={filters.searchQuery}
              onSearchChange={filters.setSearchQuery}
              tagFilter={filters.tagFilter}
              onTagFilter={filters.setTagFilter}
              priorityFilter={filters.priorityFilter}
              onPriorityFilter={filters.setPriorityFilter}
              hasActiveFilters={filters.hasActiveFilters}
              onClearFilters={filters.clearFilters}
            />
          )}

          {/* View Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {currentView === 'kanban' && (
                <KanbanBoard
                  backlogTasks={filteredBacklogTasks}
                  todayTasks={filteredTodayTasks}
                  doneTasks={filteredDoneTasks}
                  allTasks={store.tasks}
                  onComplete={store.completeTask}
                  onDelete={store.deleteTask}
                  onHighlight={store.setHighlight}
                  onFocus={handleFocusOnTask}
                  onMoveTask={store.moveTask}
                  onReorder={store.reorderTasks}
                  onOpenTask={handleOpenTask}
                />
              )}
              {currentView === 'list' && (
                <ListView
                  todayTasks={filteredTodayTasks}
                  backlogTasks={filteredBacklogTasks}
                  doneTasks={filteredDoneTasks}
                  onComplete={store.completeTask}
                  onDelete={store.deleteTask}
                  onHighlight={store.setHighlight}
                  onFocus={handleFocusOnTask}
                  onOpenTask={handleOpenTask}
                />
              )}
              {currentView === 'calendar' && (
                <CalendarView
                  tasks={store.tasks}
                  onOpenTask={handleOpenTask}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Habits Section */}
          <HabitSection
            habits={habits.habits}
            onToggle={habits.toggleHabitToday}
            onAdd={habits.addHabit}
            onDelete={habits.deleteHabit}
          />
        </div>
      </div>

      {/* Modals & Overlays */}
      <AddTaskModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={store.addTask}
      />

      <TaskDrawer
        task={syncedDrawerTask}
        isOpen={!!syncedDrawerTask}
        onClose={() => setDrawerTask(null)}
        onUpdate={store.updateTask}
        onComplete={store.completeTask}
        onDelete={store.deleteTask}
        onToggleSubtask={store.toggleSubtask}
        onAddSubtask={store.addSubtask}
      />

      <CommandPalette
        isOpen={showCommandPalette}
        onClose={() => setShowCommandPalette(false)}
        tasks={store.tasks}
        onCreateTask={() => setShowAddModal(true)}
        onFocusMode={handleEnterFocus}
        onViewChange={handleViewChange}
        onToggleTheme={toggleTheme}
        onSelectTask={handleSelectFromPalette}
        theme={theme}
      />

      <FocusMode
        isActive={focus.isActive}
        task={focusTask}
        timeLeft={focus.timeLeft}
        isRunning={focus.isRunning}
        timerMode={focus.timerMode}
        progressPercent={focus.progressPercent}
        sessionCount={focus.sessionCount}
        onStart={focus.startTimer}
        onPause={focus.pauseTimer}
        onReset={focus.resetTimer}
        onComplete={handleFocusComplete}
        onBreak={focus.switchToBreak}
        onExit={focus.exitFocusMode}
      />
    </div>
  );
}
