import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXTwitter, faInstagram, faYoutube } from "@fortawesome/free-brands-svg-icons";

const Footer: React.FC = () => {
    return (
            <div className="flex justify-between items-center text-sm text-blue-500">
                <span>For more info</span>
                <div className="flex space-x-4">
                <a href="https://x.com" target="_blank" rel="noopener noreferrer">
                    <FontAwesomeIcon icon={faXTwitter} className="h-5 w-5 text-white hover:text-gray-400" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                    <FontAwesomeIcon icon={faInstagram} className="h-5 w-5 text-white hover:text-gray-400" />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                    <FontAwesomeIcon icon={faYoutube} className="h-5 w-5 text-white hover:text-gray-400" />
                </a>
                </div>
            </div>
    );
};

export default Footer