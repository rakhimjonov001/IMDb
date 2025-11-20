import { Link, Outlet } from "react-router";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import { useSaved } from "@/providers/SavedProvider";
import { Badge } from "./ui/badge";
import { useTheme } from "@/providers/ThemeProvider";
import { useUser } from "@/providers/UserProvider";


function Layout() {
  const { saved } = useSaved();
  const { theme, toggleTheme } = useTheme();
  const { user, loading } = useUser();

  // Пока идёт загрузка пользователя — показываем спиннер или пустой экран
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-neutral-500 dark:text-neutral-400">
        Загрузка...
      </div>
    );
  }


  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-300 ${theme === "light"
          ? "bg-neutral-100 text-neutral-900"
          : "bg-neutral-950 text-neutral-100"
        }`}
    >
      <header
        className={`flex items-center justify-between px-6 py-4 border-b ${theme === "light"
            ? "bg-neutral-200 border-neutral-300"
            : "bg-neutral-900 border-neutral-800"
          }`}
      >
        <div className="flex items-center space-x-6">
          <Link to="/" className="text-2xl font-bold text-yellow-400">
            IMDb
          </Link>

          <nav className="hidden md:flex items-center space-x-4 text-sm">
            <Link to="/movies" className="hover:text-yellow-400">Movies</Link>
            <Link to="/tv" className="hover:text-yellow-400">TV Shows</Link>
            <Link to="/news" className="hover:text-yellow-400">News</Link>
            <Link to="/saved" className="hover:text-yellow-400 flex items-center gap-1">
              Хочу посмотреть
              <Badge className="bg-red-600">{saved.length}</Badge>
            </Link>
          </nav>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center bg-neutral-800 rounded-md">
            <Input
              type="text"
              placeholder="Search IMDb"
              className="bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 w-48 md:w-64 text-sm"
            />
            <Button variant="ghost" size="icon" className="text-yellow-400 hover:text-yellow-300">
              🔍
            </Button>
          </div>

          <Button
            onClick={toggleTheme}
            variant="outline"
            className="border-neutral-700 text-sm"
          >
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </Button>

          <Link to="/profile">
            <div className="flex items-center justify-center cursor-pointer w-10 h-10 rounded-full bg-yellow-500 text-white text-base font-bold">
              {user?.username && <p>{user.username[0]}</p>}
            </div>
          </Link>

        </div>
      </header>

      <Separator />

      <main className="flex-1 container mx-auto px-6 py-6">
        <Outlet />
      </main>

      <footer
        className={`py-6 text-center text-sm border-t ${theme === "light"
            ? "text-neutral-600 border-neutral-300"
            : "text-neutral-500 border-neutral-800"
          }`}
      >
        © {new Date().getFullYear()} IMDb Clone — Created with ❤️ by Dotlabs
      </footer>
    </div>
  );
}

export default Layout;
