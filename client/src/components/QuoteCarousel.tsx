import { Box, Typography } from "@mui/material";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const quotes = [
  {
    text: "The difference between a good player and a great player is the mental game.",
    author: "Efren 'Bata' Reyes",
  },
  {
    text: "My mindset is that I'm going to win every single tournament I play in. That's the mentality you have to have.",
    author: "Ronnie O'Sullivan",
  },
  {
    text: "Billiards is a science in geometry and physics, a chess game with balls.",
    author: "Willie Mosconi",
  },
  {
    text: "It's about having that sheer determination not to give up, even when things are going wrong.",
    author: "Mark Selby",
  },
  {
    text: "In pool, you must always be thinking three shots ahead.",
    author: "Rudolf Wanderone (Minnesota Fats)",
  },
  {
    text: "The art of snooker is to know when to take a chance and when to play safe. It's life in miniature.",
    author: "Steve Davis",
  },
  {
    text: "When you start thinking about the trophy, you stop concentrating on the next shot. Be in the moment.",
    author: "Stephen Hendry",
  },
  {
    text: "Focus is a matter of deciding what things you're not going to do. Everything else is distraction.",
    author: "John Higgins",
  },
];

const QuoteCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % quotes.length);
    }, 8000);
  }, []);

  const currentQuote = quotes[currentIndex];

  const quoteVariants = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 1.05 },
  };

  return (
    <Box
      sx={{
        textAlign: "center",
        p: { xs: 3, md: 5 },
        bgcolor: "#202020",
        borderRadius: "1rem",
        boxShadow: "0 10px 30px rgba(0,0,0,0.8)",
        minHeight: 250,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        transition: "background-color 0.5s",
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial="initial"
          animate="animate"
          exit="exit"
          variants={quoteVariants}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          <Typography
            variant="h5"
            component="blockquote"
            sx={{
              fontStyle: "italic",
              color: "#f0f0f0",
              mb: 2,
              minHeight: { xs: 100, md: 80 },
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            "{currentQuote.text}"
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontWeight: 600,
              color: "primary.light",
            }}
          >
            — {currentQuote.author}
          </Typography>
        </motion.div>
      </AnimatePresence>
    </Box>
  );
};

export default QuoteCarousel;
