import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  const footerLinks = [
    {
      title: "Découvrir",
      links: ["Praticiens", "Spécialités", "Comment ça marche", "FAQ"],
    },
    {
      title: "Légal",
      links: ["Conditions d'utilisation", "Politique de confidentialité", "Mentions légales", "Cookies"],
    },
    {
      title: "Contact",
      links: ["Support", "Devenir praticien", "Presse", "Partenariats"],
    },
  ];

  return (
    <footer className="bg-gradient-to-r from-indigo-900 to-purple-900 text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-1 lg:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <span className="text-3xl font-bold bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
                MediZen
              </span>
            </Link>
            <p className="text-gray-300 mb-4">
              Votre plateforme de prise de rendez-vous en ligne pour les praticiens de médecine douce et alternative.
            </p>
            <div className="flex space-x-4 mt-6">
              {["facebook", "twitter", "instagram", "linkedin"].map((social) => (
                <motion.a
                  key={social}
                  href={`#${social}`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-white/10 hover:bg-white/20 transition-all p-2 rounded-full"
                >
                  <span className="sr-only">{social}</span>
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"
                      clipRule="evenodd"
                    />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((section, index) => (
            <div key={index}>
              <h3 className="text-lg font-semibold mb-4 text-indigo-200">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <motion.a
                      href="#"
                      className="text-gray-300 hover:text-white transition-colors inline-block relative"
                      whileHover={{ x: 5 }}
                    >
                      {link}
                      <motion.span
                        className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-400"
                        whileHover={{ width: "100%" }}
                        transition={{ duration: 0.3 }}
                      ></motion.span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12 bg-white/5 p-6 rounded-lg"
        >
          <h3 className="text-lg font-semibold mb-4">Restez informé</h3>
          <p className="text-gray-300 mb-4">
            Abonnez-vous à notre newsletter pour recevoir nos dernières actualités et conseils santé.
          </p>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Votre email"
              className="flex-grow px-4 py-2 rounded-full bg-white/10 text-white border border-transparent focus:border-indigo-300 focus:outline-none"
            />
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="bg-indigo-500 hover:bg-indigo-600 text-white font-medium px-6 py-2 rounded-full transition-colors"
            >
              S'abonner
            </motion.button>
          </div>
        </motion.div>

        {/* Copyright */}
        <div className="mt-12 pt-6 border-t border-white/10 text-center">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} MediZen. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
