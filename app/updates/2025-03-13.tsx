// import React from "react";

// const updateData = {
//   id: 1,
//   title: "Game-Changing Personalization for MRKT",
//   date: "March 13, 2025",
//   type: "New Feature",
//   description: {
//     mainHeading: "A Smarter, More Personalized MRKT Experience",
//     sections: [
//       {
//         subHeading: "",
//         contentType: "paragraph",
//         content: "We’ve rolled out a game-changing update to make your MRKT experience more personalized and efficient than ever.",
//       },
//       {
//         subHeading: "What’s New?",
//         contentType: "list",
//         content: [
//           "New User Onboarding – Get set up in seconds. Select the markets you trade and customize your experience from day one.",
//           "Personalized Dashboards – Your dashboard now adapts in real-time to your portfolio, keeping you focused on the assets that matter most.",
//           "Custom MRKT Reports – Receive a tailored market report with real-time insights, key trends, and expert analysis, designed around your investments.",
//         ],
//         mediaType: "image",
//         mediaUrl: "/update_1.jpeg", // ✅ Image from public folder
//       },
//       {
//         subHeading: "",
//         contentType: "paragraph",
//         content: "This update ensures you instantly get the insights you need, helping you make faster, more informed decisions.",
//       },
//     ],
//   },
// };

// const getLabelClasses = (type: string) => {
//   switch (type) {
//     case "New Feature":
//       return "bg-green-500/20 text-green-400 border border-green-400/50";
//     case "Improvement":
//       return "bg-blue-500/20 text-blue-400 border border-blue-400/50";
//     case "Bug Fix":
//       return "bg-red-500/20 text-red-400 border border-red-400/50";
//     default:
//       return "bg-gray-500/20 text-gray-400 border border-gray-400/50";
//   }
// };

// const Update20250313: React.FC = () => {
//   return (
//     <div className="relative p-6 pt-12 w-full max-w-3xl border border-gray-700 rounded-lg shadow-md bg-[#1a1a1a] mb-8">
      
//       {/* ✅ Elegant Top-Left Label */}
//       <span
//         className={`absolute top-4 left-4 px-3 py-1 text-xs font-medium rounded ${getLabelClasses(updateData.type)}`}
//       >
//         {updateData.type}
//       </span>

//       {/* Title & Date */}
//       <h2 className="text-xl font-bold mb-4">{updateData.title}</h2>
//       <p className="text-gray-400 text-sm mb-2">{updateData.date}</p>

//       {/* Main Heading */}
//       <h3 className="text-lg font-semibold text-white">{updateData.description.mainHeading}</h3>

//       {/* Sections */}
//       {updateData.description.sections.map((section, index) => (
//         <div key={index} className="mt-6">
//           {section.mediaType === "image" ? (
//             <img
//               src={section.mediaUrl}
//               alt="Update Image"
//               className="w-full max-w-[1028px] h-auto rounded-lg mb-4"
//             />
//           ) : null}

//           {/* Paragraph Content */}
//           {section.contentType === "paragraph" && typeof section.content === "string" ? (
//             <p className="text-gray-400 text-sm leading-relaxed">{section.content}</p>
//           ) : null}

//           {/* List Content */}
//           {section.contentType === "list" && Array.isArray(section.content) ? (
//             <ul className="list-disc list-inside space-y-1 text-sm text-gray-300 mt-2">
//               {section.content.map((point, pointIndex) => (
//                 <li key={pointIndex}>{point}</li>
//               ))}
//             </ul>
//           ) : null}
//         </div>
//       ))}

//       <hr className="mt-6 border-gray-700 w-full" />
//     </div>
//   );
// };

// export default Update20250313;




// import React from "react";

// const updateData = {
//   id: 1,
//   title: "Game-Changing Personalization for MRKT",
//   date: "March 13, 2025",
//   type: "New Feature",
//   description: {
//     mainHeading: "A Smarter, More Personalized MRKT Experience",
//     sections: [
//       {
//         subHeading: "",
//         contentType: "paragraph",
//         content: "We’ve rolled out a game-changing update to make your MRKT experience more personalized and efficient than ever.",
//       },
//       {
//         subHeading: "What’s New?",
//         contentType: "list",
//         content: [
//           "New User Onboarding – Get set up in seconds. Select the markets you trade and customize your experience from day one.",
//           "Personalized Dashboards – Your dashboard now adapts in real-time to your portfolio, keeping you focused on the assets that matter most.",
//           "Custom MRKT Reports – Receive a tailored market report with real-time insights, key trends, and expert analysis, designed around your investments.",
//         ],
//         mediaType: "image",
//         mediaUrl: "/update_1.jpeg", // ✅ Image from public folder
//       },
//       {
//         subHeading: "",
//         contentType: "paragraph",
//         content: "This update ensures you instantly get the insights you need, helping you make faster, more informed decisions.",
//       },
//     ],
//   },
// };

// const getLabelClasses = (type: string) => {
//   switch (type) {
//     case "New Feature":
//       return "bg-blue-500/20 text-blue-400 border border-blue-400/50";
//     case "Improvement":
//       return "bg-green-500/20 text-green-400 border border-green-400/50";
//     case "Bug Fix":
//       return "bg-red-500/20 text-red-400 border border-red-400/50";
//     default:
//       return "bg-gray-500/20 text-gray-400 border border-gray-400/50";
//   }
// };

// const Update20250313: React.FC = () => {
//   return (
//     <div className="relative p-6 pt-12 w-full max-w-3xl border border-gray-700 rounded-lg shadow-md bg-[#1a1a1a] mb-8 font-sans">
      
//       {/* ✅ Elegant Top-Left Label */}
//       <span
//         className={`absolute top-4 left-4 px-3 py-1 text-xs font-medium rounded ${getLabelClasses(updateData.type)}`}
//       >
//         {updateData.type}
//       </span>

//       {/* Title & Date */}
//       <h2 className="text-xl font-bold mb-4">{updateData.title}</h2>
//       <p className="text-gray-400 text-sm mb-2">{updateData.date}</p>

//       {/* Main Heading */}
//       <h3 className="text-lg font-semibold text-white">{updateData.description.mainHeading}</h3>

//       {/* Sections */}
//       {updateData.description.sections.map((section, index) => (
//         <div key={index} className="mt-6">
//           {section.mediaType === "image" ? (
//             <img
//               src={section.mediaUrl}
//               alt="Update Image"
//               className="w-full max-w-[1028px] h-auto rounded-lg mb-4"
//             />
//           ) : null}

//           {/* Paragraph Content */}
//           {section.contentType === "paragraph" && typeof section.content === "string" ? (
//             <p className="text-muted-foreground/90 leading-relaxed text-base sm:text-md">
//               {section.content}
//             </p>
//           ) : null}

//           {/* List Content */}
//           {section.contentType === "list" && Array.isArray(section.content) ? (
//             <ul className="list-disc list-inside space-y-1 text-base text-gray-300 mt-2">
//               {section.content.map((point, pointIndex) => (
//                 <li key={pointIndex}>{point}</li>
//               ))}
//             </ul>
//           ) : null}
//         </div>
//       ))}

//       <hr className="mt-6 border-gray-700 w-full" />
//     </div>
//   );
// };

// export default Update20250313;









// import React from "react";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faXTwitter, faInstagram, faYoutube } from "@fortawesome/free-brands-svg-icons";

// const Update20250313: React.FC = () => {
//   return (
//     <div className="relative p-6 pt-12 w-full max-w-3xl border border-gray-700 rounded-lg shadow-md bg-[#1a1a1a] mb-8 font-sans">
      
//       {/* ✅ Elegant Top-Left Label */}
//       <span className="absolute top-4 left-4 px-3 py-1 text-xs font-medium rounded bg-blue-500/20 text-blue-400 border border-blue-400/50">
//         New Feature
//       </span>

//       {/* Title & Date */}
//       <h2 className="text-xl font-bold mb-4">Game-Changing Personalization for MRKT</h2>
//       <p className="text-gray-400 text-sm mb-2">March 13, 2025</p>

//       {/* Main Heading */}
//       <h3 className="text-lg font-semibold text-white">A Smarter, More Personalized MRKT Experience</h3>

//       {/* Intro Paragraph */}
//       <p className="text-muted-foreground/90 leading-relaxed text-base sm:text-md mt-4">
//         We’ve rolled out a game-changing update to make your MRKT experience more personalized and efficient than ever.
//       </p>

//       {/* Image (Now Placed Above "What's New") */}
//       <img
//         src="/update_1.jpeg"
//         alt="MRKT Personalization Update"
//         className="w-full max-w-[1028px] h-auto rounded-lg mt-6"
//       />

//       {/* "What's New" Heading */}
//       <h4 className="text-md font-semibold text-white mt-6">What’s New?</h4>

//       {/* List of Features */}
//       <ul className="list-disc list-inside space-y-1 text-base text-gray-300 mt-2">
//         <li>New User Onboarding – Get set up in seconds. Select the markets you trade and customize your experience from day one.</li>
//         <li>Personalized Dashboards – Your dashboard now adapts in real-time to your portfolio, keeping you focused on the assets that matter most.</li>
//         <li>Custom MRKT Reports – Receive a tailored market report with real-time insights, key trends, and expert analysis, designed around your investments.</li>
//       </ul>

//       {/* Video (Autoplay, Loop, No Controls) */}
//       <video autoPlay loop muted playsInline className="w-full max-w-[1028px] h-auto rounded-lg mt-6">
//         <source src="/update_2.mp4" type="video/mp4" />
//         Your browser does not support the video tag.
//       </video>

//       {/* Closing Paragraph */}
//       <p className="text-muted-foreground/90 leading-relaxed text-base sm:text-md mt-4">
//         This update ensures you instantly get the insights you need, helping you make faster, more informed decisions.
//       </p>

//       <hr className="mt-6 border-gray-700 w-full" />

//       {/* ✅ "For More Info" & Social Media Logos */}
//       <div className="flex justify-between items-center mt-4 text-sm text-gray-400">
//   <span>For more info</span>
//   <div className="flex space-x-4">
    
//     {/* X.com (Twitter) Logo */}
//     <a href="https://x.com" target="_blank" rel="noopener noreferrer">
//       <FontAwesomeIcon icon={faXTwitter} className="h-5 w-5 text-white hover:text-gray-400" />
//     </a>

//     {/* Instagram Logo */}
//     <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
//       <FontAwesomeIcon icon={faInstagram} className="h-5 w-5 text-white hover:text-gray-400" />
//     </a>

//     {/* YouTube Logo */}
//     <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
//       <FontAwesomeIcon icon={faYoutube} className="h-5 w-5 text-white hover:text-gray-400" />
//     </a>

//   </div>
// </div>

//     </div>
//   );
// };

// export default Update20250313;

import React from "react";
import Footer from "./footer";

const Update20250313: React.FC = () => {
  const getLabelClasses = (type: string) => {
    switch (type) {
      case "New Feature":
        return "bg-black-500/20 text-purple-400 border border-purple-400/50";
      case "Improvement":
        return "bg-black-500/20 text-green-400 border border-green-400/50";
      case "Bug Fix":
        return "bg-black-500/20 text-red-400 border border-red-400/50";
      default:
        return "bg-black-500/20 text-gray-400 border border-gray-400/50";
    }
  };

  return (
    <div className="relative p-6 pt-14 w-full max-w-3xl border border-gray-700 rounded-lg shadow-md bg-black mb-12 font-sans">
      
      {/* Top-Left Label */}
      <span className={`absolute top-5 left-5 px-3 py-1 text-xs font-medium rounded bg-black border ${getLabelClasses("New Feature")}`}>
        New Feature
      </span>

      {/* Title & Date */}
      <h2 className="text-xl font-bold mb-6">Game-Changing Personalization for MRKT</h2>
      {/* <p className="text-gray-400 text-sm mb-6">March 13, 2025</p> */}

      {/* Main Heading */}
      <h3 className="text-lg font-semibold text-white mb-4">A Smarter, More Personalized MRKT Experience</h3>

      {/* Intro Paragraph */}
      <p className="text-gray-300 leading-relaxed text-base sm:text-md mb-6">
        We’ve rolled out a game-changing update to make your MRKT experience more personalized and efficient than ever.
      </p>

      {/* Image */}
      <img
        src="/update_1.jpeg"
        alt="MRKT Personalization Update"
        className="w-full max-w-[1028px] h-auto rounded-lg mb-8"
      />

      {/* "What's New" Heading */}
      <h4 className="text-md font-semibold text-white mb-4">What’s New?</h4>

      {/* List of Features */}
      <ul className="list-disc list-inside space-y-3 text-base text-gray-300 mb-8">
        <li>New User Onboarding – Get set up in seconds. Select the markets you trade and customize your experience from day one.</li>
        <li>Personalized Dashboards – Your dashboard now adapts in real-time to your portfolio, keeping you focused on the assets that matter most.</li>
        <li>Custom MRKT Reports – Receive a tailored market report with real-time insights, key trends, and expert analysis, designed around your investments.</li>
      </ul>

      {/* Video (Autoplay, Loop, No Controls) */}
      <video autoPlay loop muted playsInline className="w-full max-w-[1028px] h-auto rounded-lg mb-8">
        <source src="/update_2.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Closing Paragraph */}
      <p className="text-gray-300 leading-relaxed text-base sm:text-md mb-8">
        This update ensures you instantly get the insights you need, helping you make faster, more informed decisions.
      </p>

      <hr className="border-gray-700 w-full mb-6" />

      {/* "For More Info" & Social Media Logos */}
      <Footer />
    </div>
  );
};

export default Update20250313;

