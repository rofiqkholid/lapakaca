import { defineStore } from "pinia";
import { ref, watch } from "vue";

export const useThemeStore = defineStore("theme", () => {
    const isDark = ref(false);

    // Load theme from localStorage
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
        isDark.value = savedTheme === "dark";
    } else {
        // Default to system preference
        isDark.value = window.matchMedia("(prefers-color-scheme: dark)").matches;
    }

    // Apply theme on load
    if (isDark.value) {
        document.documentElement.classList.add("dark");
    }

    // Watch for theme changes
    watch(isDark, (newValue) => {
        if (newValue) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    });

    const toggleTheme = () => {
        isDark.value = !isDark.value;
    };

    return {
        isDark,
        toggleTheme,
    };
});
