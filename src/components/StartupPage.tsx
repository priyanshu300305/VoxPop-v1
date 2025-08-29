import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import {
  MessageSquare,
  Shield,
  Zap,
  Eye,
  Users,
  TrendingUp,
  ChevronRight,
  Sparkles,
} from "lucide-react";

interface StartupPageProps {
  onEnterApp: () => void;
}

export function StartupPage({ onEnterApp }: StartupPageProps) {
  const [showParticles, setShowParticles] = useState(false);

  useEffect(() => {
    const timer = setTimeout(
      () => setShowParticles(true),
      1000,
    );
    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const logoVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        duration: 1,
        ease: "easeOut",
        type: "spring",
        stiffness: 100,
      },
    },
  };

  const featureCardVariants = {
    hidden: { x: -100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
    hover: {
      scale: 1.05,
      y: -10,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  const AnonymousElement = ({
    delay,
    type,
  }: {
    delay: number;
    type: number;
  }) => {
    const elementTypes = [
      // Anonymous silhouette
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        className="fill-blue-400/30"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M20 19v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      </svg>,
      // Question mark
      <div className="text-purple-400/40 text-xl font-bold">
        ?
      </div>,
      // Masked text
      <div className="text-blue-500/30 text-sm font-mono">
        ***
      </div>,
      // Anonymous mask
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        className="fill-gray-400/30"
      >
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM7 13.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm5-6c-.83 0-1.5-.67-1.5-1.5S11.17 4.5 12 4.5s1.5.67 1.5 1.5S12.83 7.5 12 7.5zm5 6c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
      </svg>,
      // Hidden identity text
      <div className="text-indigo-400/25 text-xs">HIDDEN</div>,
      // Anonymous shield
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        className="fill-green-400/30"
      >
        <path d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,7C13.4,7 14.8,8.6 14.8,10V11H16V16H8V11H9.2V10C9.2,8.6 10.6,7 12,7M12,8.2C11.2,8.2 10.4,8.7 10.4,10V11H13.6V10C13.6,8.7 12.8,8.2 12,8.2Z" />
      </svg>,
    ];

    return (
      <motion.div
        className="absolute pointer-events-none"
        initial={{
          opacity: 0,
          scale: 0,
          x: Math.random() * (window.innerWidth || 1200),
          y: Math.random() * (window.innerHeight || 800),
        }}
        animate={{
          opacity: [0, 0.6, 0.3, 0],
          scale: [0, 1, 1.2, 0],
          x: Math.random() * (window.innerWidth || 1200),
          y: Math.random() * (window.innerHeight || 800),
          rotate: [0, 360],
        }}
        transition={{
          duration: 8 + Math.random() * 4,
          delay,
          repeat: Infinity,
          repeatDelay: Math.random() * 3,
          ease: "easeInOut",
        }}
      >
        {elementTypes[type % elementTypes.length]}
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">
      {/* Animated Anonymous Elements */}
      {showParticles && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 25 }).map((_, i) => (
            <AnonymousElement
              key={i}
              delay={i * 0.3}
              type={i}
            />
          ))}
        </div>
      )}

      {/* Animated Background Gradients */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"
        animate={{
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating Anonymous Text */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 text-6xl font-bold text-blue-200/10 select-none"
          animate={{
            opacity: [0, 0.3, 0],
            x: [-50, 50],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ANONYMOUS
        </motion.div>

        <motion.div
          className="absolute top-3/4 right-1/4 text-4xl font-bold text-purple-200/10 select-none"
          animate={{
            opacity: [0, 0.2, 0],
            x: [50, -50],
            rotate: [0, -3, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
        >
          PRIVATE
        </motion.div>

        <motion.div
          className="absolute top-1/2 left-3/4 text-5xl font-bold text-indigo-200/10 select-none"
          animate={{
            opacity: [0, 0.25, 0],
            y: [-30, 30],
            rotate: [0, 2, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 6,
          }}
        >
          SECURE
        </motion.div>
      </div>

      <motion.div
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Logo Animation */}
        <motion.div
          className="text-center mb-12"
          variants={itemVariants}
        >
          <motion.div
            className="inline-flex items-center justify-center mb-6"
            variants={logoVariants}
          >
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-2xl shadow-2xl">
              <MessageSquare className="h-12 w-12 text-white" />
            </div>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4"
            variants={itemVariants}
          >
            VoxPop
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-600 mb-2"
            variants={itemVariants}
          >
            Empowering Student Voices
          </motion.p>

          <motion.div
            className="flex items-center justify-center space-x-2 text-blue-600"
            variants={itemVariants}
          >
            <Sparkles className="h-5 w-5" />
            <span className="text-lg">
              Where Every Voice Matters
            </span>
            <Sparkles className="h-5 w-5" />
          </motion.div>
        </motion.div>

        {/* Hero Description */}
        <motion.div
          className="text-center max-w-3xl mb-12"
          variants={itemVariants}
        >
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-800 mb-6"
            variants={itemVariants}
          >
            Anonymous Feedback Platform
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 leading-relaxed"
            variants={itemVariants}
          >
            Share feedback, engage in two-way dialogue, and see
            real progress on community issues. Your identity
            stays completely protected while your voice drives
            meaningful change.
          </motion.p>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 max-w-5xl"
          variants={containerVariants}
        >
          <motion.div
            className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/20"
            variants={featureCardVariants}
            whileHover="hover"
          >
            <div className="text-center">
              <motion.div
                className="bg-gradient-to-r from-blue-500 to-blue-600 p-3 rounded-lg w-fit mx-auto mb-4"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <Shield className="h-8 w-8 text-white" />
              </motion.div>
              <h3 className="text-xl font-semibold mb-2">
                100% Anonymous
              </h3>
              <p className="text-gray-600">
                Complete privacy protection with secure session
                management
              </p>
            </div>
          </motion.div>

          <motion.div
            className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/20"
            variants={featureCardVariants}
            whileHover="hover"
          >
            <div className="text-center">
              <motion.div
                className="bg-gradient-to-r from-purple-500 to-purple-600 p-3 rounded-lg w-fit mx-auto mb-4"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <Zap className="h-8 w-8 text-white" />
              </motion.div>
              <h3 className="text-xl font-semibold mb-2">
                Two-Way Chat
              </h3>
              <p className="text-gray-600">
                Continue conversations with administrators in
                real-time
              </p>
            </div>
          </motion.div>

          <motion.div
            className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/20"
            variants={featureCardVariants}
            whileHover="hover"
          >
            <div className="text-center">
              <motion.div
                className="bg-gradient-to-r from-green-500 to-green-600 p-3 rounded-lg w-fit mx-auto mb-4"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <Eye className="h-8 w-8 text-white" />
              </motion.div>
              <h3 className="text-xl font-semibold mb-2">
                Full Transparency
              </h3>
              <p className="text-gray-600">
                Track progress on all issues with public status
                updates
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Additional Features */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 max-w-4xl"
          variants={containerVariants}
        >
          <motion.div
            className="flex items-center space-x-4 bg-white/60 backdrop-blur-sm rounded-lg p-4 shadow-md"
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
          >
            <div className="bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-lg">
              <Users className="h-6 w-6 text-white" />
            </div>
            <div>
              <h4 className="font-semibold">
                Community Upvoting
              </h4>
              <p className="text-sm text-gray-600">
                Prioritize issues that matter most
              </p>
            </div>
          </motion.div>

          <motion.div
            className="flex items-center space-x-4 bg-white/60 backdrop-blur-sm rounded-lg p-4 shadow-md"
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
          >
            <div className="bg-gradient-to-r from-teal-500 to-cyan-500 p-2 rounded-lg">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <div>
              <h4 className="font-semibold">
                AI-Powered Analytics
              </h4>
              <p className="text-sm text-gray-600">
                Smart sentiment and trend analysis
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center"
          variants={itemVariants}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              onClick={onEnterApp}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg"
            >
              <span>Enter VoxPop</span>
              <motion.div
                className="ml-2"
                animate={{ x: [0, 5, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ChevronRight className="h-5 w-5" />
              </motion.div>
            </Button>
          </motion.div>

          <motion.p
            className="text-sm text-gray-500 mt-4"
            variants={itemVariants}
          >
            Join the movement for transparent, anonymous
            communication
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Bottom Wave Animation */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-blue-600/20 to-transparent"
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Anonymous Silhouettes in corners */}
      <motion.div
        className="absolute top-10 left-10 opacity-10"
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg
          width="60"
          height="60"
          viewBox="0 0 24 24"
          className="fill-gray-400"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M20 19v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute bottom-10 right-10 opacity-10"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, -15, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      >
        <svg
          width="50"
          height="50"
          viewBox="0 0 24 24"
          className="fill-gray-400"
        >
          <path d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,7C13.4,7 14.8,8.6 14.8,10V11H16V16H8V11H9.2V10C9.2,8.6 10.6,7 12,7M12,8.2C11.2,8.2 10.4,8.7 10.4,10V11H13.6V10C13.6,8.7 12.8,8.2 12,8.2Z" />
        </svg>
      </motion.div>
    </div>
  );
}