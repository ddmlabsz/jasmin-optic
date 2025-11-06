"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Gender = "homme" | "femme" | null;
type EyewearType = "vue" | "soleil" | null;
type FaceShape = "ovale" | "rond" | "carre" | "coeur" | "allonge" | null;
type Style = "minimaliste" | "classique" | "fashion" | "sport" | null;
type Budget = "economique" | "moyen" | "premium" | null;

const faceShapes = [
  {
    id: "ovale",
    name: "Ovale",
    icon: "M12 4C12 4 8 5 8 8.5C8 12 8 16 12 20C16 16 16 12 16 8.5C16 5 12 4 12 4Z",
  },
  {
    id: "rond",
    name: "Rond",
    icon: "M12 4C8 4 5 7 5 11C5 15 8 20 12 20C16 20 19 15 19 11C19 7 16 4 12 4Z",
  },
  {
    id: "carre",
    name: "Carré",
    icon: "M6 6H18V18H6V6Z M8 4H16V20H8V4Z",
  },
  {
    id: "coeur",
    name: "Cœur",
    icon: "M12 20C12 20 6 15 6 10C6 7 8 5 10 5C11 5 12 6 12 6C12 6 13 5 14 5C16 5 18 7 18 10C18 15 12 20 12 20Z",
  },
  {
    id: "allonge",
    name: "Allongé",
    icon: "M10 4H14V20H10V4Z M8 6H16V18H8V6Z",
  },
];

const styles = [
  {
    id: "minimaliste",
    name: "Minimaliste",
    description: "simple, fin, léger",
    color: "from-gray-50 to-gray-100",
    textColor: "text-gray-900",
    borderColor: "border-gray-300",
  },
  {
    id: "classique",
    name: "Classique",
    description: "formes standards et discrètes",
    color: "from-amber-50 to-amber-100",
    textColor: "text-amber-900",
    borderColor: "border-amber-300",
  },
  {
    id: "fashion",
    name: "Fashion",
    description: "moderne, tendance, branches épaisses",
    color: "from-purple-50 to-purple-100",
    textColor: "text-purple-900",
    borderColor: "border-purple-300",
  },
  {
    id: "sport",
    name: "Sport",
    description: "léger, solide, flexible",
    color: "from-blue-50 to-blue-100",
    textColor: "text-blue-900",
    borderColor: "border-blue-300",
  },
];

const budgets = [
  {
    id: "economique",
    name: "Économique",
    range: "80–120 TND",
    color: "from-green-50 to-green-100",
    textColor: "text-green-900",
    borderColor: "border-green-300",
  },
  {
    id: "moyen",
    name: "Moyen",
    range: "120–260 TND",
    color: "from-blue-50 to-blue-100",
    textColor: "text-blue-900",
    borderColor: "border-blue-300",
  },
  {
    id: "premium",
    name: "Premium",
    range: "260+ TND",
    color: "from-amber-50 to-amber-100",
    textColor: "text-amber-900",
    borderColor: "border-amber-300",
  },
];

export default function QuizPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [gender, setGender] = useState<Gender>(null);
  const [eyewearType, setEyewearType] = useState<EyewearType>(null);
  const [faceShape, setFaceShape] = useState<FaceShape>(null);
  const [style, setStyle] = useState<Style>(null);
  const [budget, setBudget] = useState<Budget>(null);

  const totalSteps = 5;
  const progress = (step / totalSteps) * 100;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep((prevStep) => prevStep + 1);
    } else {
      // Navigate to results with query params
      router.push(
        `/quiz/results?gender=${gender}&eyewearType=${eyewearType}&faceShape=${faceShape}&style=${style}&budget=${budget}`
      );
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return gender !== null;
      case 2:
        return eyewearType !== null;
      case 3:
        return faceShape !== null;
      case 4:
        return style !== null;
      case 5:
        return budget !== null;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Header */}
      <div className="border-b border-gray-100 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-black"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Retour
            </Link>
            <div className="text-sm font-medium text-gray-500">
              Étape {step} sur {totalSteps}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-gray-100">
            <motion.div
              className="h-full bg-gradient-to-r from-[#4A7568] to-[#5a8677]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <AnimatePresence mode="wait" initial={false}>
            {/* Step 1: Gender */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-12"
              >
                <div className="text-center">
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-4 font-serif text-4xl font-light text-gray-900 lg:text-5xl"
                  >
                    Pour commencer
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-gray-600"
                  >
                    Tu es...
                  </motion.p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {["homme", "femme"].map((g, index) => (
                    <motion.button
                      key={g}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      onClick={() => setGender(g as Gender)}
                      className={`group relative overflow-hidden border-2 bg-white p-12 transition-all duration-300 hover:shadow-2xl ${
                        gender === g
                          ? "border-[#4A7568] shadow-xl"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      {/* Selection Indicator */}
                      {gender === g && (
                        <motion.div
                          layoutId="gender-selected"
                          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#4A7568]"
                        >
                          <Check className="h-5 w-5 text-white" />
                        </motion.div>
                      )}

                      <div className="text-center">
                        <div className="mb-4 text-6xl">
                          {g === "homme" ? "👨" : "👩"}
                        </div>
                        <h3 className="text-2xl font-semibold capitalize text-gray-900">
                          {g}
                        </h3>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Eyewear Type */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-12"
              >
                <div className="text-center">
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-4 font-serif text-4xl font-light text-gray-900 lg:text-5xl"
                  >
                    Quel type de lunettes cherches-tu ?
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-gray-600"
                  >
                    Choisis ta catégorie
                  </motion.p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <motion.button
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    onClick={() => setEyewearType("vue")}
                    className={`group relative overflow-hidden border-2 bg-white p-12 transition-all duration-300 hover:shadow-2xl ${
                      eyewearType === "vue"
                        ? "border-[#4A7568] shadow-xl"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {/* Selection Indicator */}
                    {eyewearType === "vue" && (
                      <motion.div
                        layoutId="eyewear-selected"
                        className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#4A7568]"
                      >
                        <Check className="h-5 w-5 text-white" />
                      </motion.div>
                    )}

                    <div className="text-center">
                      <div className="mb-6 text-6xl">👓</div>
                      <h3 className="mb-2 text-2xl font-semibold text-gray-900">
                        Lunettes de Vue
                      </h3>
                      <p className="text-sm text-gray-500">
                        Pour un usage quotidien
                      </p>
                    </div>
                  </motion.button>

                  <motion.button
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    onClick={() => setEyewearType("soleil")}
                    className={`group relative overflow-hidden border-2 bg-white p-12 transition-all duration-300 hover:shadow-2xl ${
                      eyewearType === "soleil"
                        ? "border-[#4A7568] shadow-xl"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {/* Selection Indicator */}
                    {eyewearType === "soleil" && (
                      <motion.div
                        layoutId="eyewear-selected"
                        className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#4A7568]"
                      >
                        <Check className="h-5 w-5 text-white" />
                      </motion.div>
                    )}

                    <div className="text-center">
                      <div className="mb-6 text-6xl">🕶️</div>
                      <h3 className="mb-2 text-2xl font-semibold text-gray-900">
                        Lunettes de Soleil
                      </h3>
                      <p className="text-sm text-gray-500">
                        Protection solaire stylée
                      </p>
                    </div>
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Face Shape */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ 
                  duration: 0.3, 
                  ease: [0.22, 1, 0.36, 1],
                  exit: { duration: 0.2 }
                }}
                className="space-y-12"
              >
                <div className="text-center">
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-4 font-serif text-4xl font-light text-gray-900 lg:text-5xl"
                  >
                    Quelle forme ressemble le plus à ton visage ?
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-gray-600"
                  >
                    Choisis la forme qui se rapproche le plus de ton visage
                  </motion.p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {faceShapes.map((shape, index) => (
                    <motion.button
                      key={shape.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.05 }}
                      onClick={() => setFaceShape(shape.id as FaceShape)}
                      className={`group relative overflow-hidden border-2 bg-white p-8 transition-all duration-300 hover:shadow-xl ${
                        faceShape === shape.id
                          ? "border-[#4A7568] shadow-lg"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      {/* Selection Indicator */}
                      {faceShape === shape.id && (
                        <motion.div
                          layoutId="face-selected"
                          className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-[#4A7568]"
                        >
                          <Check className="h-4 w-4 text-white" />
                        </motion.div>
                      )}

                      {/* Face Shape SVG */}
                      <div className="mb-4 flex justify-center">
                        <svg
                          className={`h-24 w-24 transition-colors ${
                            faceShape === shape.id
                              ? "fill-[#4A7568]"
                              : "fill-gray-300 group-hover:fill-gray-400"
                          }`}
                          viewBox="0 0 24 24"
                        >
                          <path d={shape.icon} />
                        </svg>
                      </div>

                      <h3 className="text-center text-lg font-semibold text-gray-900">
                        {shape.name}
                      </h3>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 4: Style */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ 
                  duration: 0.3, 
                  ease: [0.22, 1, 0.36, 1],
                  exit: { duration: 0.2 }
                }}
                className="space-y-12"
              >
                <div className="text-center">
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-4 font-serif text-4xl font-light text-gray-900 lg:text-5xl"
                  >
                    Quel style préfères-tu ?
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-gray-600"
                  >
                    Sélectionne le style qui te correspond
                  </motion.p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  {styles.map((s, index) => (
                    <motion.button
                      key={s.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      onClick={() => setStyle(s.id as Style)}
                      className={`group relative overflow-hidden border-2 bg-gradient-to-br p-10 text-left transition-all duration-300 hover:shadow-xl ${
                        s.color
                      } ${
                        style === s.id
                          ? "border-gray-900 shadow-lg"
                          : `${s.borderColor} hover:border-gray-400`
                      }`}
                    >
                      {/* Selection Indicator */}
                      {style === s.id && (
                        <motion.div
                          layoutId="style-selected"
                          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-gray-900"
                        >
                          <Check className="h-5 w-5 text-white" />
                        </motion.div>
                      )}

                      <div>
                        <h3
                          className={`mb-3 text-2xl font-bold ${s.textColor}`}
                        >
                          {s.name}
                        </h3>
                        <p className={`text-sm ${s.textColor} opacity-80`}>
                          {s.description}
                        </p>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 5: Budget */}
            {step === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-12"
              >
                <div className="text-center">
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-4 font-serif text-4xl font-light text-gray-900 lg:text-5xl"
                  >
                    Quel est ton budget ?
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-gray-600"
                  >
                    Aide-nous à te proposer les meilleures options
                  </motion.p>
                </div>

                <div className="grid gap-6">
                  {budgets.map((b, index) => (
                    <motion.button
                      key={b.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      onClick={() => setBudget(b.id as Budget)}
                      className={`group relative overflow-hidden border-2 bg-gradient-to-r p-8 text-left transition-all duration-300 hover:shadow-xl ${
                        b.color
                      } ${
                        budget === b.id
                          ? "border-gray-900 shadow-lg"
                          : `${b.borderColor} hover:border-gray-400`
                      }`}
                    >
                      {/* Selection Indicator */}
                      {budget === b.id && (
                        <motion.div
                          layoutId="budget-selected"
                          className="absolute right-6 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-gray-900"
                        >
                          <Check className="h-6 w-6 text-white" />
                        </motion.div>
                      )}

                      <div className="flex items-center justify-between pr-16">
                        <div>
                          <h3
                            className={`mb-2 text-2xl font-bold ${b.textColor}`}
                          >
                            {b.name}
                          </h3>
                          <p className={`text-lg ${b.textColor} opacity-80`}>
                            {b.range}
                          </p>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-16 flex items-center justify-between"
          >
            <button
              onClick={handleBack}
              disabled={step === 1}
              className={`inline-flex items-center gap-2 px-6 py-3 text-sm font-medium transition-all ${
                step === 1
                  ? "cursor-not-allowed text-gray-300"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <ArrowLeft className="h-4 w-4" />
              Précédent
            </button>

            <motion.button
              onClick={handleNext}
              disabled={!canProceed()}
              whileHover={canProceed() ? { scale: 1.05 } : {}}
              whileTap={canProceed() ? { scale: 0.95 } : {}}
              className={`inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold uppercase tracking-wider transition-all ${
                canProceed()
                  ? "bg-[#4A7568] text-white hover:bg-[#3d6156]"
                  : "cursor-not-allowed bg-gray-200 text-gray-400"
              }`}
            >
              {step === totalSteps ? "Voir mes résultats" : "Suivant"}
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

