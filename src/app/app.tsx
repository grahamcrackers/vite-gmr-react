import { useState } from "react";
import reactLogo from "@/assets/react.svg";
import viteLogo from "/vite.svg";
import { AppProvider } from "./provider";

export function App() {
    const [count, setCount] = useState(0);

    return (
        <AppProvider>
            <div className="mx-auto max-w-7xl p-8 text-center">
                <div className="mb-8">
                    <a href="https://vite.dev" target="_blank" className="inline-block">
                        <img
                            src={viteLogo}
                            className="h-24 p-6 transition-[filter] duration-300 will-change-[filter] hover:drop-shadow-[0_0_2em_#646cffaa]"
                            alt="Vite logo"
                        />
                    </a>
                    <a href="https://react.dev" target="_blank" className="inline-block">
                        <img
                            src={reactLogo}
                            className="logo-react h-24 p-6 transition-[filter] duration-300 will-change-[filter] hover:drop-shadow-[0_0_2em_#61dafbaa]"
                            alt="React logo"
                        />
                    </a>
                </div>
                <h1 className="mb-8 text-[3.2em] leading-[1.1]">Vite + React</h1>
                <div className="p-8">
                    <button
                        onClick={() => setCount((count) => count + 1)}
                        className="light:bg-neutral-50 cursor-pointer rounded-lg border border-transparent bg-zinc-900 px-5 py-2.5 text-base font-medium transition-[border-color] duration-250 hover:border-[#646cff] focus:outline focus:outline-4 focus:outline-[-webkit-focus-ring-color] focus-visible:outline focus-visible:outline-4 focus-visible:outline-[-webkit-focus-ring-color] dark:bg-zinc-900"
                    >
                        count is {count}
                    </button>
                    <p className="mt-4">
                        Edit <code>src/App.tsx</code> and save to test HMR
                    </p>
                </div>
                <p className="text-neutral-500">Click on the Vite and React logos to learn more</p>
            </div>
        </AppProvider>
    );
}
