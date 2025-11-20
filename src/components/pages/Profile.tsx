import React, { useState } from "react";
import { useUser } from "@/providers/UserProvider";
import { useTheme } from "@/providers/ThemeProvider";

const Profile: React.FC = () => {
  const { user, setUser } = useUser();
  const { theme } = useTheme();
  const [newUsername, setNewUsername] = useState("");

  if (!user)
    return (
      <p className="text-center mt-10 text-gray-600">
        Пользователь не найден
      </p>
    );

  const firstLetter = user.username?.[0]?.toUpperCase() ?? "U";

  return (
    <div
      className={`max-w-3xl mx-auto mt-10 p-6 rounded-lg shadow-md transition-colors ${
        theme === "light"
          ? "bg-white text-gray-900"
          : "bg-neutral-900 text-white"
      }`}
    >
      <h2 className="text-2xl font-bold border-b pb-2 mb-6 border-neutral-300">
        Профиль пользователя
      </h2>

    
      <div className="flex items-center gap-6 mb-8">
        
        
        <div
          className={`w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold shadow-lg ${
            theme === "light"
              ? "bg-yellow-400 text-neutral-900"
              : "bg-yellow-500 text-neutral-900"
          }`}
        >
          {firstLetter}
        </div>

        
        <div className="space-y-2">
          <p>
            <span className="font-semibold">Username:</span> {user.username}
          </p>
        </div>
      </div>

      {/* ИЗМЕНЕНИЕ USERNAME */}
      <div className="mt-4 space-y-3">
        <label className="block font-semibold">Изменить username:</label>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Новый username"
            value={newUsername}
            onChange={(e) => setNewUsername(e.target.value)}
            className={`flex-1 px-3 py-2 rounded border focus:outline-none transition-colors ${
              theme === "light"
                ? "bg-gray-100 border-gray-300 focus:border-yellow-500"
                : "bg-neutral-800 border-neutral-700 focus:border-yellow-400"
            }`}
          />

          <button
            onClick={() => {
              if (newUsername.trim()) {
                setUser({ ...user, username: newUsername });
                setNewUsername("");
              }
            }}
            className="px-4 py-2 bg-yellow-500 text-black font-semibold rounded hover:bg-yellow-400 transition-colors"
          >
            Сохранить
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
