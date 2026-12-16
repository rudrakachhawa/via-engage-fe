import { clearAllStorage, getItemFromStorage, setItemInStorage } from "@/utils/localStorageUtility";
import axios from "axios";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { store } from "@/store"; // Make sure your store is accessible here
import { clearUser } from "@/store/slices/userSlice";

export function getServerBaseUrl(): string {
    return (process.env.NEXT_PUBLIC_SERVER_BASE_URL ?? "http://localhost:8000").replace(
        /\/$/,
        "",
    );
}

// Create axios instance
const api = axios.create({
    baseURL: getServerBaseUrl(),
    withCredentials: true,
});

/**
 * The Firebase ID token to send. Firebase ID tokens expire after an hour, so
 * the one saved at sign-in can't be reused for long: Firebase's getIdToken()
 * returns its cached token and refreshes it shortly before it expires.
 * The saved token only marks that the person signed in to the app (sign-out
 * clears it), and is the fallback if Firebase can't be reached.
 */
async function getAuthToken(): Promise<string | null> {
    const saved = getItemFromStorage<string>('accessToken');
    if (!saved || typeof window === "undefined") return saved;
    try {
        // On page load Firebase restores the session asynchronously.
        await auth.authStateReady();
        const fresh = await auth.currentUser?.getIdToken();
        if (fresh) {
            if (fresh !== saved) setItemInStorage('accessToken', fresh);
            return fresh;
        }
    } catch (err) {
        console.warn("Could not refresh the sign-in token", err);
    }
    return saved;
}

// Request interceptor
api.interceptors.request.use(
    async (config) => {
        const token = await getAuthToken();

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor (optional)


api.interceptors.response.use(
    (response) => response,
    async (error) => {
        // Handle 401 globally
        if (error.response?.status === 401) {
            console.log("Unauthorized");
            store.dispatch(clearUser());
            clearAllStorage();
            signOut(auth).catch(() => { /* already signed out */ });

            // Redirect to the landing page (/)
            if (typeof window !== "undefined") {
                window.location.href = "/";
            }
        }

        return Promise.reject(error);
    }
);

export default api;