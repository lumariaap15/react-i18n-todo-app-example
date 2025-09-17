"use client";
import { useState, useMemo, useEffect } from "react";
import { useTranslation, Trans } from "react-i18next";
import i18n, { changeLanguage, getCurrentLanguage } from "./i18n";

// 🎯 React i18n Todo App - Essential Patterns
// Focused demonstration of core i18next features for practical use

type Priority = 'high' | 'medium' | 'low';
type Filter = 'all' | 'active' | 'completed';
type Gender = 'male' | 'female';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  createdAt: Date;
  completedAt?: Date;
}

interface User {
  name: string;
  gender: Gender;
}

export default function AdvancedI18nTodoApp() {
  // 🎯 SLIDE 3: useTranslation Hook - Basic Usage
  // Load multiple namespaces, handle loading state manually
  const { t, i18n: i18nInstance, ready } = useTranslation(['common', 'todo'], {
    useSuspense: false, // BONUS: Handle loading manually instead of Suspense
  });
  
  // 🐛 Fix hydration issues by ensuring client-side rendering
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  // State management
  const [todos, setTodos] = useState<Todo[]>([
    {
      id: '1',
      text: 'Learn advanced i18next patterns',
      completed: false,
      priority: 'high',
      createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 min ago
    },
    {
      id: '2', 
      text: 'Implement pluralization rules',
      completed: true,
      priority: 'medium',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      completedAt: new Date(Date.now() - 1000 * 60 * 15), // 15 min ago
    },
  ]);
  
  const [user, setUser] = useState<User>({ name: 'Alex', gender: 'male' });
  const [newTodoText, setNewTodoText] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [currentLanguage, setCurrentLanguage] = useState(getCurrentLanguage());

  // 🎯 SLIDE 3: Language Change - Simple and Effective
  // The hook automatically re-renders components when language changes
  const handleLanguageChange = () => {
    const newLang = currentLanguage === 'en' ? 'es' : 'en';
    changeLanguage(newLang);
    setCurrentLanguage(newLang);
  };

  // Simple filtering and stats (memoized for performance)
  const filteredTodos = useMemo(() => {
    return todos.filter(todo => {
      if (filter === 'active') return !todo.completed;
      if (filter === 'completed') return todo.completed;
      return true;
    });
  }, [todos, filter]);

  const todoStats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, percentage };
  }, [todos]);

  // CRUD Operations
  const addTodo = () => {
    if (!newTodoText.trim()) return;
    
    const newTodo: Todo = {
      id: Date.now().toString(),
      text: newTodoText,
      completed: false,
      priority: 'medium',
      createdAt: new Date(),
    };
    
    setTodos([...todos, newTodo]);
    setNewTodoText('');
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo => 
      todo.id === id 
        ? { 
            ...todo, 
            completed: !todo.completed,
            completedAt: !todo.completed ? new Date() : undefined
          }
        : todo
    ));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  // Simple relative time helper
  const getRelativeTime = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / (1000 * 60));
    if (minutes < 60) return t('common:time.minutes_ago', { count: minutes });
    const hours = Math.floor(minutes / 60);
    return t('common:time.hours_ago', { count: hours });
  };

  // 🎯 BONUS: Manual loading handling (useSuspense: false)
  if (!ready || !isClient) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-lg font-medium text-gray-600">
          Loading translations...
        </div>
      </div>
    );
  }

  const count = 10;
  const name = user.name;

  // Translations are ready and client-side rendered

  return (
		<div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
			<div className="max-w-4xl mx-auto">
				{/* Header Section */}
				<header className="text-center mb-8">
					<h1 className="text-4xl font-bold text-gray-800 mb-2">
						{t("common:title")}
					</h1>
					<p className="text-gray-600">{t("common:subtitle")}</p>
				</header>

				<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
					{/* User Profile Card */}
					<div className="bg-white rounded-xl shadow-lg p-6">
						<h2 className="text-xl font-semibold mb-4 text-gray-800">
							{t("common:user.profile")}
						</h2>

						{/* 🎯 SLIDE 4: Context-based Translation */}
						{/* Uses context parameter for grammatical gender */}
						<div className="mb-4">
							<p className="text-lg font-medium text-indigo-600">
								{t("common:welcome", { name: user.name, context: user.gender })}
							</p>
						</div>

						{/* 🎯 SLIDE 5: Trans Component for Complex HTML */}
						{/* When you need HTML inside translations */}
						{isClient && (
							<div className="mb-4 p-3 bg-blue-50 rounded-lg text-gray-700">
								<Trans i18nKey="user_messages_unread" count={count}>
									Hello <strong>{{ name }}</strong>, you
									have {{ count }} unread message.{" "}
									<a className="text-blue-500 hover:underline cursor-pointer" href="/msgs">Go to messages</a>
								</Trans>
							</div>
						)}

						<div className="space-y-3">
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-1">
									{t("common:user.name_label")}
								</label>
								<input
									type="text"
									value={user.name}
									onChange={(e) => setUser({ ...user, name: e.target.value })}
									className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-800"
								/>
							</div>

							<div>
								<label className="block text-sm font-medium text-gray-700 mb-1">
									{t("common:user.gender_label")}
								</label>
								<select
									value={user.gender}
									onChange={(e) =>
										setUser({ ...user, gender: e.target.value as Gender })
									}
									className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-800 cursor-pointer"
								>
									<option value="male">{t("common:user.male")}</option>
									<option value="female">{t("common:user.female")}</option>
								</select>
							</div>
						</div>

						{/* Language Switcher */}
						<div className="mt-6 pt-4 border-t border-gray-200">
							<button
								onClick={handleLanguageChange}
								className="w-full px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors duration-200 font-medium cursor-pointer"
							>
								{t("common:change_language")}
							</button>
							<p className="text-xs text-gray-500 mt-2 text-center">
								{t("common:current_language")}
							</p>
						</div>
					</div>

					{/* Todo Management */}
					<div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
						{/* 🎯 SLIDE 4: Pluralization - Automatic Grammar */}
						{/* i18next automatically chooses: zero/one/other based on count */}
						<div className="flex justify-between items-center mb-6">
							<div>
								<h2 className="text-xl font-semibold text-gray-800">
									{/* Pluralization: 0 tasks, 1 task, 5 tasks */}
									{t("todo:items", { count: todoStats.total })}
								</h2>
								<p className="text-sm text-gray-600">
									{/* Another pluralization example */}
									{t("todo:completed", { count: todoStats.completed })}
								</p>
							</div>

							{todoStats.total > 0 && (
								<div className="text-right">
									<p className="text-lg font-bold text-indigo-600">
										{todoStats.percentage}%
									</p>
									<p className="text-xs text-gray-500">Completed</p>
								</div>
							)}
						</div>

						{/* Add Todo Form */}
						<div className="mb-6">
							<div className="flex gap-2">
								<input
									type="text"
									value={newTodoText}
									onChange={(e) => setNewTodoText(e.target.value)}
									onKeyPress={(e) => e.key === "Enter" && addTodo()}
									placeholder={t("todo:placeholder")}
									className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-800 placeholder-gray-500"
								/>
								<button
									onClick={addTodo}
									className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-200 font-medium cursor-pointer"
								>
									{t("todo:add")}
								</button>
							</div>
						</div>

						{/* Filters */}
						<div className="flex gap-2 mb-4">
							{(["all", "active", "completed"] as Filter[]).map(
								(filterType) => (
									<button
										key={filterType}
										onClick={() => setFilter(filterType)}
										className={`px-3 py-1 rounded-full text-sm font-medium transition-colors duration-200 cursor-pointer ${
											filter === filterType
												? "bg-indigo-600 text-white"
												: "bg-gray-200 text-gray-700 hover:bg-gray-300"
										}`}
									>
										{t(`todo:filters.${filterType}`)}
									</button>
								)
							)}
						</div>

						{/* Todo List */}
						<div className="space-y-2">
							{filteredTodos.length === 0 ? (
								<div className="text-center py-8 text-gray-500">
									{todoStats.total === 0
										? t("todo:empty_state")
										: t("todo:completed_state")}
								</div>
							) : (
								filteredTodos.map((todo) => (
									<div
										key={todo.id}
										className={`p-4 border rounded-lg transition-all duration-200 ${
											todo.completed
												? "bg-green-50 border-green-200"
												: "bg-white border-gray-200 hover:border-indigo-300"
										}`}
									>
										<div className="flex items-center justify-between">
											<div className="flex items-center gap-3 flex-1">
												<input
													type="checkbox"
													checked={todo.completed}
													onChange={() => toggleTodo(todo.id)}
													className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 cursor-pointer"
												/>
												<div className="flex-1">
													<p
														className={`font-medium ${
															todo.completed
																? "line-through text-gray-500"
																: "text-gray-800"
														}`}
													>
														{todo.text}
													</p>
													<div className="flex items-center gap-2 mt-1">
														<span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">
															{t(`todo:priority.${todo.priority}`)}
														</span>
														<span className="text-xs text-gray-500">
															{getRelativeTime(todo.createdAt)}
														</span>
														{todo.completedAt && (
															<span className="text-xs text-green-600">
																✓ {getRelativeTime(todo.completedAt)}
															</span>
														)}
													</div>
												</div>
											</div>
											<button
												onClick={() => deleteTodo(todo.id)}
												className="ml-2 px-2 py-1 text-red-600 hover:bg-red-50 rounded transition-colors duration-200 cursor-pointer"
												title={t("todo:actions.delete")}
											>
												🗑️
											</button>
										</div>
									</div>
								))
							)}
						</div>

						{/* Clear Completed Button */}
						{todoStats.completed > 0 && (
							<div className="mt-4 pt-4 border-t border-gray-200">
								<button
									onClick={clearCompleted}
									className="text-sm text-red-600 hover:text-red-800 font-medium cursor-pointer"
								>
									{t("todo:actions.clear_completed")} ({todoStats.completed})
								</button>
							</div>
						)}
					</div>
				</div>

				{/* 🎯 BONUS EXAMPLES (Development Only) */}
				{process.env.NODE_ENV === "development" && (
					<div className="mt-8 bg-gray-100 rounded-lg p-4">
						<h3 className="font-semibold text-gray-800 mb-2">
							🎯 BONUS: Advanced Features
						</h3>
						<div className="text-sm text-gray-600 space-y-2">
							{/* BONUS: Language Detector */}
							<div>
								<strong>Language Detector:</strong> Auto-detected{" "}
								{i18nInstance.language} from browser
							</div>

							{/* BONUS: Exists Function */}
							<div>
								<strong>Exists Function:</strong>
								<span
									className={
										i18nInstance.exists("todo:add")
											? "text-green-600"
											: "text-red-600"
									}
								>
									{" "}
									todo:add {i18nInstance.exists("todo:add") ? "✓" : "✗"}
								</span>
								<span
									className={
										i18nInstance.exists("todo:missing_key")
											? "text-green-600"
											: "text-red-600"
									}
								>
									{" "}
									todo:missing_key{" "}
									{i18nInstance.exists("todo:missing_key") ? "✓" : "✗"}
								</span>
							</div>

							{/* BONUS: Namespace Info */}
							<div>
								<strong>Loaded Namespaces:</strong>{" "}
								{Array.isArray(i18nInstance.options.ns)
									? i18nInstance.options.ns.join(", ")
									: i18nInstance.options.ns}
							</div>

							{/* BONUS: saveMissing Demo */}
							<div>
								<strong>saveMissing:</strong> Try using a missing key - check
								console
								<button
									onClick={() => t("demo:missing_key")}
									className="ml-2 px-2 py-1 bg-blue-500 text-white text-xs rounded cursor-pointer"
								>
									Test Missing Key
								</button>
							</div>

							{/* BONUS: Cache Management */}
							<div>
								<strong>Cache Management:</strong> Clear translation cache
								<button
									onClick={() => {
										// Clear all i18next related localStorage
										Object.keys(localStorage).forEach((key) => {
											if (key.includes("i18next")) {
												localStorage.removeItem(key);
											}
										});
										// Force reload resources
										i18nInstance.reloadResources().then(() => {
											window.location.reload();
										});
									}}
									className="ml-2 px-2 py-1 bg-red-500 text-white text-xs rounded cursor-pointer"
								>
									Force Clear & Reload
								</button>
							</div>

							<div>
								<strong>Translation Ready:</strong> {ready ? "Yes" : "No"}
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	);
}










