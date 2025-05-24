import React from 'react';

const Error404 = () => {
    return (
        <div className="min-h-screen bg-black text-red-600 flex flex-col items-center justify-center relative overflow-hidden">
            {/* Background animation */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://i.postimg.cc/DzLx1YjQ/270055-P5-KT2-M-653.jpg"
                    alt="Creepy Forest"
                    className="w-full h-full object-cover opacity-30"
                />
            </div>

            {/* Fog overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-60 z-10" />

            {/* Main content */}
            <div className="z-20 text-center px-6">
                <h1 className="text-7xl font-extrabold animate-pulse drop-shadow-xl">404</h1>
                <h2 className="text-3xl md:text-4xl font-bold mt-4 text-white drop-shadow-lg">
                    You made a mistake...
                </h2>
                <p className="mt-4 text-gray-300 text-lg">
                    There's nothing to see here... only darkness and silence. Go back quickly...
                </p>
                <a
                    href="/"
                    className="inline-block mt-6 px-6 py-3 bg-red-700 text-white font-semibold rounded-lg shadow-md hover:bg-red-800 transition duration-300"
                >
                    ⛔ Return to homepage
                </a>

                {/* Creepy image */}
                <div className="mt-10">
                    <img
                        src="https://media.giphy.com/media/Q8bIc1vPvx5Ak/giphy.gif"
                        alt="Scary glitch"
                        className="w-72 mx-auto rounded-md shadow-lg"
                    />
                </div>
            </div>
        </div>
    );
};

export default Error404;
