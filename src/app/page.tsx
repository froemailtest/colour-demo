// "use client";

// import { useState } from "react";
// import { Card } from "@/src/components/ui/card";

// export default function HomePage() {
//   const [bgColor, setBgColor] = useState("bg-white");

//   const colors = [
//     { name: "Black", bg: "bg-black" },
//     { name: "Pink", bg: "bg-pink-400" },
//     { name: "Grass Green", bg: "bg-green-500" },
//     { name: "Sky Blue", bg: "bg-sky-400" },
//   ];

//   return (
//     <div
//       className={`min-h-screen ${bgColor} flex items-center justify-center transition-colors duration-300`}
//     >
//       <div className="grid grid-cols-2 gap-4 p-4">
//         {colors.map((color) => (
//           <Card
//             key={color.name}
//             onClick={() => setBgColor(color.bg)}
//             className={`h-24 w-32 cursor-pointer ${color.bg} flex items-center justify-center text-white font-medium shadow-lg hover:scale-105 transition`}
//           >
//             {color.name}
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// }
"use client";

import { useState } from "react";
import { Card } from "@/src/components/ui/card";

export default function HomePage() {
  const [bgColor, setBgColor] = useState("bg-white");

  const colors = [
    { name: "Black", bg: "bg-black" },
    { name: "Pink", bg: "bg-pink-400" },
    { name: "Grass Green", bg: "bg-green-500" },
    { name: "Sky Blue", bg: "bg-sky-400" },
  ];

  return (
    <div
      className={`min-h-screen ${bgColor} flex flex-col transition-colors duration-300`}
    >
      {/* Heading at Top */}
      <div className="pt-6 text-center">
        <h1 className="text-2xl font-semibold text-red-600">
          Click any colour to change the background
        </h1>
        
      </div>

      {/* Center Color Boxes */}
      <div className="flex flex-1 items-center justify-center">
        <div className="grid grid-cols-2 gap-4 p-4">
          {colors.map((color) => (
            <Card
              key={color.name}
              onClick={() => setBgColor(color.bg)}
              className={`h-24 w-32 cursor-pointer ${color.bg} flex items-center justify-center text-white font-medium shadow-lg hover:scale-105 transition`}
            >
              {color.name}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
