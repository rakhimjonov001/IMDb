import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router";
import SavedProvider from "./providers/SavedProvider.tsx";
import { ThemeProvider } from "./providers/ThemeProvider.tsx";
import UserProvider from "./providers/UserProvider.tsx";
import SettingsProvider from "./providers/SettingsProvider.tsx";
import { Provider } from "react-redux"
import { store } from "./store.ts";
import TrailerProvider from "./providers/TrailerProvider.tsx";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<Provider store={store}>
			<TrailerProvider>
			<BrowserRouter>
				<UserProvider>
					<SettingsProvider>
						<ThemeProvider>
							<SavedProvider>
								<App />
							</SavedProvider>
						</ThemeProvider>
					</SettingsProvider>
				</UserProvider>
			</BrowserRouter>
			</TrailerProvider>
		</Provider>
	</StrictMode>
);
