import React, { useState } from "react";
import { motion } from "framer-motion";

const specialties = [
  "Naturopathie",
  "Ostéopathie",
  "Acupuncture", 
  "Sophrologie",
  "Réflexologie",
  "Massage thérapeutique",
  "Hypnothérapie",
  "Aromathérapie",
  "Phytothérapie",
  "Médecine chinoise",
  "Yoga thérapeutique",
  "Ayurveda"
];

const SearchSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const setSelectedSpecialty = (value: string) => {
    setSearchTerm(value);
  };
  const [location, setLocation] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const filteredSpecialties = specialties.filter(specialty => 
    specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100, damping: 10 } }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-purple-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Trouvez votre praticien en quelques clics
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Plus de 1000 praticiens qualifiés disponibles pour des consultations en ligne ou en personne dans toute la France
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Spécialité
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setIsDropdownOpen(true);
                    }}
                    onFocus={() => setIsDropdownOpen(true)}
                    placeholder="Naturopathie, Ostéopathie, etc."
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none transition-all"
                  />
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto"
                    >
                      <motion.ul
                        variants={container}
                        initial="hidden"
                        animate="show"
                      >
                        {filteredSpecialties.map((specialty, index) => (
                          <motion.li
                            key={index}
                            variants={item}
                            onClick={() => {
                              setSelectedSpecialty(specialty);
                              setSearchTerm(specialty);
                              setIsDropdownOpen(false);
                            }}
                            className="px-4 py-2 cursor-pointer hover:bg-indigo-50 transition-colors"
                          >
                            {specialty}
                          </motion.li>
                        ))}
                        {filteredSpecialties.length === 0 && (
                          <motion.li variants={item} className="px-4 py-2 text-gray-500">
                            Aucun résultat trouvé
                          </motion.li>
                        )}
                      </motion.ul>
                    </motion.div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Lieu
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Paris, Lyon, Marseille..."
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none transition-all"
                />
              </div>

              <div className="flex items-end">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-all"
                >
                  <div className="flex justify-center items-center space-x-2">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      ></path>
                    </svg>
                    <span>Rechercher</span>
                  </div>
                </motion.button>
              </div>
            </div>

            {/* Popular searches */}
            <div className="mt-6 pt-4 border-t border-gray-100">
              <p className="text-sm text-gray-500 mb-2">Recherches populaires :</p>
              <div className="flex flex-wrap gap-2">
                {["Naturopathie", "Ostéopathie", "Acupuncture", "Sophrologie", "Réflexologie"].map((tag, index) => (
                  <motion.span
                    key={index}
                    whileHover={{ scale: 1.05, backgroundColor: "#EEF2FF" }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setSelectedSpecialty(tag);
                      setSearchTerm(tag);
                    }}
                    className="inline-block bg-gray-100 hover:bg-gray-200 rounded-full px-3 py-1 text-sm font-medium text-gray-700 cursor-pointer transition-all"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-center items-center text-gray-600 text-sm">
            <svg
              className="w-5 h-5 text-indigo-500 mr-2"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              ></path>
            </svg>
            Plus de 1000 praticiens certifiés disponibles
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SearchSection;
