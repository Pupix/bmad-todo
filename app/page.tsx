import { TodoForm, TodoList } from '@/app/components';
import { TodoProvider } from '@/app/components/TodoProvider';

export default function Home() {
  return (
    <TodoProvider>
      <div className="min-h-screen bg-background transition-colors">
        <header className="border-b border-border dark:border-border-dark">
          <div className="max-w-4xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-text dark:text-text-dark">
                  Todo List
                </h1>
                <p className="mt-2 text-text-muted dark:text-text-muted-dark">
                  Organize your tasks and stay productive
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-8">
            <TodoForm />
          </div>
          <div>
            <TodoList />
          </div>
        </main>

        <footer className="mt-12 border-t border-border dark:border-border-dark">
          <div className="max-w-4xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
            <p className="text-center text-sm text-text-muted dark:text-text-muted-dark">
              Built with Next.js, React, TypeScript, and Tailwind CSS
            </p>
          </div>
        </footer>
      </div>
    </TodoProvider>
  );
}
