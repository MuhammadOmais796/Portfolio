// "use client";

// import { useMemo } from "react";

// export default function BackgroundDots() {
//   const dots = useMemo(
//     () =>
//       Array.from({ length: 50 }, () => ({
//         left: `${Math.random() * 100}%`,
//         top: `${Math.random() * 100}%`,
//         size: Math.random() * 4 + 2,
//         opacity: Math.random() * 0.8 + 0.2,
//         duration: Math.random() * 4 + 3, // 3-7s
//         delay: Math.random() * 5, // 0-5s
//       })),
//     []
//   );

//   return (
//     <div className="absolute inset-0 overflow-hidden pointer-events-none">
//       {dots.map((dot, i) => (
//         <span
//           key={i}
//           className="absolute rounded-full bg-[#2dd4bf] animate-dot"
//           style={{
//             left: dot.left,
//             top: dot.top,
//             width: `${dot.size}px`,
//             height: `${dot.size}px`,
//             opacity: dot.opacity,
//             boxShadow: "0 0 10px #2dd4bf, 0 0 20px #2dd4bf",
//             animationDuration: `${dot.duration}s`,
//             animationDelay: `${dot.delay}s`,
//           }}
//         />
//       ))}
//     </div>
//   );
// }





// "use client";

// import { useEffect, useState } from "react";

// export default function BackgroundDots() {
//   const [dots, setDots] = useState([]);

//   useEffect(() => {
//     const randomDots = Array.from({ length: 50 }, () => ({
//       left: `${Math.random() * 100}%`,
//       top: `${Math.random() * 100}%`,
//       size: Math.random() * 4 + 2,
//       opacity: Math.random() * 0.8 + 0.2,
//       duration: Math.random() * 4 + 3,
//       delay: Math.random() * 5,
//     }));

//     setDots(randomDots);
//   }, []);

//   return (
//     <div className="absolute inset-0 overflow-hidden pointer-events-none">
//       {dots.map((dot, i) => (
//         <span
//           key={i}
//           className="absolute rounded-full bg-[#2dd4bf] animate-dot"
//           style={{
//             left: dot.left,
//             top: dot.top,
//             width: `${dot.size}px`,
//             height: `${dot.size}px`,
//             opacity: dot.opacity,
//             boxShadow: "0 0 10px #2dd4bf, 0 0 20px #2dd4bf",
//             animationDuration: `${dot.duration}s`,
//             animationDelay: `${dot.delay}s`,
//           }}
//         />
//       ))}
//     </div>
//   );
// }