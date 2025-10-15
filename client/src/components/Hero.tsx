import { Box, Typography, Button, Stack } from "@mui/material";

type HeroProps = {
  onPlayNowClick: () => void;
  onJoinTournamentClick: () => void;
};

export default function Hero({
  onPlayNowClick,
  onJoinTournamentClick,
}: HeroProps) {
  return (
    <Box
      sx={{
        height: "100vh",
        width: "100%",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        bgcolor: "#101010",

        "@keyframes zoomParallax": {
          "0%": { transform: "scale(1) translate(0%, 0%)" },
          "50%": { transform: "scale(1.15) translate(2%, 3%)" },
          "100%": { transform: "scale(1.05) translate(-1%, -1%)" },
        },

        "@keyframes scaleInFade": {
          "0%": { opacity: 0, transform: "scale(0.95)" },
          "100%": { opacity: 1, transform: "scale(1)" },
        },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: `url(/hero-image.jpeg)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          zIndex: 0,
          filter: "brightness(0.9)",
          transformOrigin: "center center",
          animation: "zoomParallax 25s ease-in-out infinite alternate",

          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.6)",
            backdropFilter: "blur(1px)",
            zIndex: 1,
          },
        }}
      />

      <Box
        sx={{
          zIndex: 2,
          maxWidth: 900,
          mx: "auto",
          px: 4,
          color: "#ffffff",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Typography
          variant="h6"
          sx={{
            mb: 2,
            fontWeight: 600,
            color: "#FDCB58",
            textShadow: "0 2px 4px rgba(0,0,0,0.8)",
            opacity: 0,
            animation: "scaleInFade 1s ease-out 0.8s forwards",
          }}
        >
          Play. Compete. Win.
        </Typography>

        <Typography
          variant="h1"
          sx={{
            mb: 4,
            lineHeight: 1.1,
            fontSize: { xs: "3rem", sm: "4rem", md: "5.5rem" },
            fontWeight: 900,
            textShadow: "0 4px 10px rgba(0,0,0,1)",
            opacity: 0,
            animation: "scaleInFade 1s ease-out 1.3s forwards",
          }}
        >
          The Ultimate <br /> Pool Experience
        </Typography>

        <Typography
          variant="body1"
          sx={{
            mb: 4,
            maxWidth: 600,
            color: "rgba(255, 255, 255, 0.8)",
            opacity: 0,
            animation: "scaleInFade 1s ease-out 1.6s forwards",
          }}
        >
          Step into our arena where precision meets passion. Master the cue,
          challenge the best, and leave your legacy on the felt.
        </Typography>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={3}
          sx={{
            mt: 4,
            justifyContent: "center",
            opacity: 0,
            animation: "scaleInFade 1s ease-out 1.8s forwards",
          }}
        >
          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={onPlayNowClick}
            sx={{
              borderRadius: "2rem",
              px: 5,
              py: 1.5,
              fontWeight: 700,
              fontSize: "1.1rem",
              boxShadow: "0 6px 15px rgba(11,132,87,0.5)",
            }}
          >
            Play Now
          </Button>
          <Button
            variant="outlined"
            size="large"
            onClick={onJoinTournamentClick}
            sx={{
              color: "#ffffff",
              borderColor: "rgba(255,255,255,0.7)",
              borderRadius: "2rem",
              px: 5,
              py: 1.5,
              fontWeight: 700,
              fontSize: "1.1rem",
              "&:hover": {
                borderColor: "#FDCB58",
                color: "#FDCB58",
                backgroundColor: "rgba(255,255,255,0.05)",
              },
            }}
          >
            Join Tournament
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
