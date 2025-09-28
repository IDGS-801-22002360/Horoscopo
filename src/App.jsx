import { useState } from "react";
//import reactLogo from "./assets/react.svg";
//import appLogo from "/favicon.svg";
//import PWABadge from "./PWABadge.jsx";
import "./App.css";

const zodiacSigns = [
    {
        sign: "Aries",
        start: "03-21",
        end: "04-19",
        description: "Aventurero y enérgico.",
        image: "https://via.placeholder.com/150?text=Aries",
    },
    {
        sign: "Tauro",
        start: "04-20",
        end: "05-20",
        description: "Paciente y confiable.",
        image: "https://via.placeholder.com/150?text=Tauro",
    },
    {
        sign: "Géminis",
        start: "05-21",
        end: "06-20",
        description: "Versátil e ingenioso.",
        image: "https://via.placeholder.com/150?text=Géminis",
    },
    {
        sign: "Cáncer",
        start: "06-21",
        end: "07-22",
        description: "Emocional y protector.",
        image: "https://via.placeholder.com/150?text=Cáncer",
    },
    {
        sign: "Leo",
        start: "07-23",
        end: "08-22",
        description: "Valiente y ambicioso.",
        image: "https://via.placeholder.com/150?text=Leo",
    },
    {
        sign: "Virgo",
        start: "08-23",
        end: "09-22",
        description: "Analítico y perfeccionista.",
        image: "https://via.placeholder.com/150?text=Virgo",
    },
    {
        sign: "Libra",
        start: "09-23",
        end: "10-22",
        description: "Equilibrado y encantador.",
        image: "https://via.placeholder.com/150?text=Libra",
    },
    {
        sign: "Escorpio",
        start: "10-23",
        end: "11-21",
        description: "Apasionado y decidido.",
        image: "https://via.placeholder.com/150?text=Escorpio",
    },
    {
        sign: "Sagitario",
        start: "11-22",
        end: "12-21",
        description: "Aventurero y optimista.",
        image: "https://via.placeholder.com/150?text=Sagitario",
    },
    {
        sign: "Capricornio",
        start: "12-22",
        end: "01-19",
        description: "Ambicioso y disciplinado.",
        image: "https://via.placeholder.com/150?text=Capricornio",
    },
    {
        sign: "Acuario",
        start: "01-20",
        end: "02-18",
        description: "Innovador e independiente.",
        image: "https://via.placeholder.com/150?text=Acuario",
    },
    {
        sign: "Piscis",
        start: "02-19",
        end: "03-20",
        description: "Sensible e intuitivo.",
        image: "https://via.placeholder.com/150?text=Piscis",
    },
];

function getZodiacSign(birthDate) {
    const date = new Date(birthDate);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const dateStr = `${month.toString().padStart(2, "0")}-${day
        .toString()
        .padStart(2, "0")}`;

    for (const zodiac of zodiacSigns) {
        const start = zodiac.start;
        const end = zodiac.end;
        if (
            (dateStr >= start && dateStr <= end) ||
            (end < start && (dateStr >= start || dateStr <= end))
        ) {
            return zodiac;
        }
    }
    return null;
}

function App() {
    const [name, setName] = useState("");
    const [birthDate, setBirthDate] = useState("");
    const [zodiac, setZodiac] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name && birthDate) {
            const sign = getZodiacSign(birthDate);
            setZodiac(sign);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-center text-blue-900">
                    Horóscopo PWA
                </h1>
            </header>
            <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label
                            htmlFor="name"
                            className="block text-sm font-medium text-gray-700"
                        >
                            Nombre
                        </label>
                        <input
                            id="name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="mt-1 w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Ingresa tu nombre"
                            required
                        />
                    </div>
                    <div>
                        <label
                            htmlFor="birthDate"
                            className="block text-sm font-medium text-gray-700"
                        >
                            Fecha de nacimiento
                        </label>
                        <input
                            id="birthDate"
                            type="date"
                            value={birthDate}
                            onChange={(e) => setBirthDate(e.target.value)}
                            className="mt-1 w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
                    >
                        Consultar Horóscopo
                    </button>
                </form>
            </div>
            {zodiac && (
                <div className="mt-8 w-full max-w-md bg-white p-6 rounded-lg shadow-md text-center">
                    <h2 className="text-2xl font-semibold text-blue-900">
                        ¡Hola, {name}!
                    </h2>
                    <p className="mt-2 text-lg">
                        Tu signo zodiacal es: <strong>{zodiac.sign}</strong>
                    </p>
                    <img
                        src={zodiac.image}
                        alt={zodiac.sign}
                        className="mt-4 mx-auto rounded-md"
                        style={{ width: "150px", height: "150px" }}
                    />
                </div>
            )}
        </div>
    );
}

export default App;
