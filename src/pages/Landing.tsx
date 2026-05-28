import {
  Container, Box, Grid, Typography, Button,
  Divider, Card, CardContent, CardMedia,
  Stack, Collapse, IconButton, TextField, Chip,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Hero from "../components/Hero";
import { TournamentCard } from "../components/TournamentCard";
import QuoteCarousel from "../components/QuoteCarousel";
import GameTypes from "../components/GameTypes";
import RegisterModal from "../components/RegistrationModal";
import LoginModal from "../components/LoginModal";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, type RefObject, useCallback } from "react";
import { COLORS } from "../theme";

type CombinedOffering = { title: string; desc: string; type: string; price: number; image: string; badge?: string };
type CartItem = CombinedOffering & { quantity: number };
type LoginData = { identifier: string; password: string };
type RegisterData = { firstName: string; lastName: string; username: string; email: string; password: string };

// ── 12 real equipment items sourced from leading billiards retailers ──────────
const combinedOfferings: CombinedOffering[] = [
  {
    title: "Predator REVO Carbon Shaft",
    desc:  "Aerospace-grade carbon fibre shaft trusted by world champions. Near-zero deflection, immune to humidity warping. The industry standard since Predator changed the game.",
    type:  "Cue Component", price: 389.99, image: "/carborn-cue-stick.jpg", badge: "Pro Choice",
  },
  {
    title: "Cuetec Cynergy SVB GEN II",
    desc:  "Co-designed with Shane Van Boening — Hall of Fame pedigree in every stroke. Carbon fibre construction with stunning maple forearm finish.",
    type:  "Performance Cue", price: 349.99, image: "/carborn-cue-stick.jpg", badge: "Hall of Fame",
  },
  {
    title: "Predator Apex 9-Foot Table",
    desc:  "The official table of the World 8-Ball & 10-Ball Championships. Tournament-grade Italian slate, Simonis 860HR cloth, precision levelling system.",
    type:  "Table", price: 4899.99, image: "/proffessonal-pool-table.jpg", badge: "Tournament Grade",
  },
  {
    title: "Brunswick Gold Crown VII",
    desc:  "Six decades of championship heritage. Preferred table at Mosconi Cup and BCA events. K-66 cushion rubber, 1-inch 3-piece slate, museum-quality finish.",
    type:  "Table", price: 6299.99, image: "/proffessonal-pool-table.jpg", badge: "Legacy Series",
  },
  {
    title: "Aramith Premier Ball Set",
    desc:  "Belgian phenolic resin — the official ball of world championships. 5× harder than polyester, consistent roll, virtually indestructible.",
    type:  "Balls & Racks", price: 219.99, image: "/8-ball-image.jpg", badge: "WPA Official",
  },
  {
    title: "iPool AI Projector System",
    desc:  "Real-time shot trajectory mapping projected directly onto the table. Used by top academies for precision coaching and analysis.",
    type:  "Technology", price: 899.99, image: "/projector-lights.jpeg", badge: "Next-Gen",
  },
  {
    title: "Billiards Table Lease (Monthly)",
    desc:  "Flexible commercial leasing with setup, maintenance, and insurance included. Ideal for clubs, events, and hospitality venues.",
    type:  "Service", price: 299.99, image: "/Pool  Billiards lease.jpeg",
  },
  {
    title: "McDermott G-Series Custom Cue",
    desc:  "Hand-crafted in Wisconsin, USA. Birdseye maple forearm with intricate inlays. Comes with I-3 performance shaft and lifetime warranty.",
    type:  "Performance Cue", price: 524.99, image: "/carborn-cue-stick.jpg", badge: "Handcrafted",
  },
  {
    title: "Simonis 860 HR Cloth (9ft)",
    desc:  "The world's most-played billiard cloth. Used on every major tournament table globally. Ultra-low pile, consistent speed, exceptional durability.",
    type:  "Accessories", price: 339.99, image: "/proffessonal-pool-table.jpg", badge: "World Standard",
  },
  {
    title: "Predator Axis Billiard Glove",
    desc:  "Ultra low-friction surface for a frictionless bridge every time. Breathable 4-way stretch, machine washable, used by pro tour players.",
    type:  "Accessories", price: 19.99, image: "/pool-gloves.jpg",
  },
  {
    title: "Master Billiard Chalk (12-Pack)",
    desc:  "Master chalk is the most widely used chalk on the professional tour. Formulated for maximum tip adhesion and minimal miscue.",
    type:  "Accessories", price: 7.99, image: "/8-ball-image.jpg",
  },
  {
    title: "Snooker Table (12ft Ashburn)",
    desc:  "Full-size 12-foot tournament snooker table with match-grade pockets. West of England wool nap cloth, cast-iron cushion rails.",
    type:  "Table", price: 8499.99, image: "/snooker-image.jpg", badge: "Snooker Pro",
  },
];

const worldClubs = [
  {
    name:     "Amsterdam Billiards Club",
    location: "New York, USA",
    since:    "1994",
    tables:   32,
    flag:     "🇺🇸",
    desc:     "Manhattan's most iconic pool room. Home to top pros like Mika Immonen, Tony Robles and Jennifer Baretta. Two floors of Brunswick Gold Crown tables.",
    specialty:"8-Ball · 9-Ball · Straight Pool",
  },
  {
    name:     "Star Billiards Manila",
    location: "Manila, Philippines",
    since:    "2002",
    tables:   46,
    flag:     "🇵🇭",
    desc:     "The mandatory stop in the heartland of world pool. 1,000 sq metres, 46 Brunswick tables — where Efren Reyes and Francisco Bustamante sharpened their craft.",
    specialty:"9-Ball · 10-Ball",
  },
  {
    name:     "Stepfield Snooker Club",
    location: "Essex, England",
    since:    "1988",
    tables:   8,
    flag:     "🇬🇧",
    desc:     "8 professional snooker tables 80 km from London. Training home of 'The Captain' Ali Carter. One of the UK's finest dedicated snooker facilities.",
    specialty:"Snooker",
  },
  {
    name:     "Athenian Barrage Club",
    location: "Athens, Greece",
    since:    "1999",
    tables:   18,
    flag:     "🇬🇷",
    desc:     "Premier Greek pool hall, host to international tournaments. Training ground for European champion Nikos Ekonomopoulos and the Greek national team.",
    specialty:"9-Ball · Straight Pool",
  },
  {
    name:     "Dorado Billiards",
    location: "Las Vegas, USA",
    since:    "2006",
    tables:   40,
    flag:     "🇺🇸",
    desc:     "40-table premier facility adjacent to the Strip. Regular venue for BCA events and home to multiple state champions. 24-hour access for members.",
    specialty:"8-Ball · 9-Ball · 10-Ball",
  },
  {
    name:     "Q Club Sheffield",
    location: "Sheffield, England",
    since:    "1992",
    tables:   20,
    flag:     "🇬🇧",
    desc:     "In the spiritual home of snooker, this academy has nurtured multiple world champions. State-of-the-art coaching facilities and full-size match tables.",
    specialty:"Snooker · English Billiards",
  },
  {
    name:     "JB Billiards",
    location: "Taipei, Taiwan",
    since:    "2001",
    tables:   30,
    flag:     "🇹🇼",
    desc:     "Taiwan's elite pool hub in a nation that consistently produces world top-10 players. Premium coaching, Predator-sponsored events, and nightly leagues.",
    specialty:"9-Ball · 10-Ball",
  },
  {
    name:     "Club Billar Zentrum",
    location: "Berlin, Germany",
    since:    "1985",
    tables:   24,
    flag:     "🇩🇪",
    desc:     "Germany's flagship billiards venue, blending traditional German precision with modern facilities. Regular host of Euro Tour qualifiers and national championships.",
    specialty:"9-Ball · Carom · Snooker",
  },
  {
    name:     "China Billiards Arena",
    location: "Shanghai, China",
    since:    "2010",
    tables:   60,
    flag:     "🇨🇳",
    desc:     "China's largest competition pool facility. 60 tables across two match halls, full broadcast infrastructure, and home to the Shanghai International Open.",
    specialty:"8-Ball · 9-Ball · Chinese 8-Ball",
  },
  {
    name:     "Snooker World HQ",
    location: "Bangkok, Thailand",
    since:    "2003",
    tables:   22,
    flag:     "🇹🇭",
    desc:     "Southeast Asia's premier snooker destination. Training base for Thai national team members and regular host of Asian Snooker Tour events.",
    specialty:"Snooker · 9-Ball",
  },
  {
    name:     "Córdoba Pool Club",
    location: "Córdoba, Spain",
    since:    "1997",
    tables:   16,
    flag:     "🇪🇸",
    desc:     "A cornerstone of Spanish billiards culture. Regular national league hub with expert coaching staff and a welcoming community for all skill levels.",
    specialty:"Carom · 8-Ball · 9-Ball",
  },
  {
    name:     "Melbourne Billiard Room",
    location: "Melbourne, Australia",
    since:    "2008",
    tables:   20,
    flag:     "🇦🇺",
    desc:     "Australia's most acclaimed pool venue. Pristine Gold Crown tables, weekly tournaments, and home to multiple Australian national champions.",
    specialty:"8-Ball · 9-Ball · Snooker",
  },
];

const highValueTournaments = [
  { name: "World Pool Championship 2026",       location: "Jeddah, Saudi Arabia",         dates: "Jul 21 – Jul 26, 2026",    prizePool: 1000000, gameType: "9-Ball",         registrationFee: 500, tier: "Major" as const,       status: "Upcoming" as const,  description: "The Crown Jewel of the World Nineball Tour. 100 of the world's top players battle for a $1M prize fund in Jeddah. Reigning champion Fedor Gorst headlines the field in Saudi Arabia's spectacular billiards arena." },
  { name: "World Snooker Championship 2026",    location: "Crucible Theatre, Sheffield",   dates: "Apr 18 – May 4, 2026",     prizePool: 2329000, gameType: "Snooker",        registrationFee: 0,   tier: "Blue Ribbon" as const, status: "Completed" as const, description: "The most prestigious snooker event on the planet — 50 consecutive years at the Crucible. £2.39M total prize fund. Wu Yize claimed the 2026 title, defeating Shaun Murphy 18–13 in a memorable final." },
  { name: "UK Open Pool Championship",          location: "Brentwood, Essex, UK",          dates: "May 26 – May 31, 2026",    prizePool: 225000,  gameType: "9-Ball",         registrationFee: 350, tier: "Major" as const,       status: "Upcoming" as const,  description: "One of the calendar's most prestigious open events. Players of all ranks compete in a format designed to maximise competitive matches and give emerging talent a genuine route to glory." },
  { name: "Florida Open Pool Championship",     location: "Caribe Royale Resort, Orlando", dates: "Aug 4 – Aug 9, 2026",      prizePool: 225000,  gameType: "9-Ball",         registrationFee: 450, tier: "Major" as const,       status: "Upcoming" as const,  description: "Matchroom's flagship USA Major at the iconic Caribe Royale Resort. A full week of elite pool action drawing the world's best players to Florida's premier billiards destination." },
  { name: "European Open Pool Championship",    location: "Sarajevo, Bosnia & Herzegovina",dates: "Mar 10 – Mar 15, 2026",    prizePool: 225000,  gameType: "9-Ball",         registrationFee: 380, tier: "Major" as const,       status: "Completed" as const, description: "Roobet-sponsored Major — the first elite pool event in Bosnia. A landmark 256-player field in a historic expansion of the World Nineball Tour into Southeastern Europe." },
  { name: "Arizona Open Pool Championship",     location: "Quechan Casino, Yuma, Arizona", dates: "Aug 13 – Aug 16, 2026",    prizePool: 125000,  gameType: "9-Ball",         registrationFee: 420, tier: "Major" as const,       status: "Upcoming" as const,  description: "A high-profile US Major at the Quechan Casino Resort. Top international and domestic talent converge in the Arizona desert for a fast-paced $125,000 showdown." },
  { name: "World Grand Prix Snooker 2026",      location: "Kai Tak Arena, Hong Kong",      dates: "Feb 3 – Feb 8, 2026",      prizePool: 950000,  gameType: "Snooker",        registrationFee: 0,   tier: "Ranking" as const,     status: "Completed" as const, description: "Top-32 ranking event at the spectacular Kai Tak Arena. Zhao Xintong claimed the title in an all-Chinese final — a record nine mainland Chinese players reached the last 16." },
  { name: "Predator Pro Billiard Series",       location: "Las Vegas, USA",                dates: "Feb 1 – Feb 7, 2026",      prizePool: 400000,  gameType: "10-Ball",        registrationFee: 600, tier: "Ranking" as const,     status: "Completed" as const, description: "Elite 10-Ball series at the Entertainment Capital of the World. Significant WNT ranking points on the line, with a global field of the sport's most precise players." },
  { name: "Carabao International Open",         location: "Jakarta, Indonesia",            dates: "Feb 4 – Feb 8, 2026",      prizePool: 100000,  gameType: "9-Ball",         registrationFee: 280, tier: "Ranking" as const,     status: "Completed" as const, description: "Prestigious ranking event in Southeast Asia's fastest-growing pool market. Held at Jakarta's premier venue, drawing top Asian and international tour professionals." },
  { name: "Chinese Taipei Open 2026",           location: "Taipei City, Taiwan",           dates: "Jan 8 – Jan 11, 2026",     prizePool: 102700,  gameType: "9-Ball",         registrationFee: 300, tier: "Ranking" as const,     status: "Completed" as const, description: "Taiwan is a powerhouse of world pool — and this ranking event delivers. The Chinese Taipei Open regularly crowns a world-class champion from Asia's deep and talented pool." },
  { name: "Players Championship by Diamond",    location: "Philadelphia, USA",             dates: "Apr 9 – Apr 12, 2026",     prizePool: 100000,  gameType: "9-Ball",         registrationFee: 310, tier: "Ranking" as const,     status: "Completed" as const, description: "Diamond-sponsored WNT ranking event at the prestigious Expo venue in Philadelphia. Crucial tour points on the line ahead of the summer Major season." },
  { name: "Pattaya Open 2026",                  location: "Pattaya, Thailand",             dates: "Mar 2 – Mar 6, 2026",      prizePool: 50000,   gameType: "9-Ball",         registrationFee: 200, tier: "Ranking" as const,     status: "Completed" as const, description: "Thailand's flagship ranking event on the beautiful Gulf coast. A hotly contested field of Asian tour regulars and international challengers compete for WNT ranking points." },
  { name: "Empire State Championship",          location: "RAXX Pool Room, New York",      dates: "Jul 23 – Jul 26, 2026",    prizePool: 58000,   gameType: "9-Ball",         registrationFee: 240, tier: "Ranking" as const,     status: "Upcoming" as const,  description: "New York City's premier ranking pool event held at the legendary RAXX Pool Room. A staple of the US summer circuit drawing top East Coast talent and international pros." },
  { name: "Vice City Classic",                  location: "Classic Billiards, Florida",    dates: "Jul 29 – Aug 2, 2026",     prizePool: 71200,   gameType: "9-Ball",         registrationFee: 260, tier: "Ranking" as const,     status: "Upcoming" as const,  description: "Miami's premier ranking event — held one week before the Florida Open Major. A full field of WNT pros soak up South Florida's electric atmosphere ahead of the biggest week in American pool." },
  { name: "Universal Open",                     location: "Mille Billiards, Jakarta",      dates: "Jun 25 – Jun 28, 2026",    prizePool: 63000,   gameType: "9-Ball",         registrationFee: 220, tier: "Ranking" as const,     status: "Upcoming" as const,  description: "Jakarta's second major ranking event of 2026. Mille Billiards provides a world-class arena as Indonesia continues to cement its status as a key destination on the global pool circuit." },
  { name: "Mosconi Cup 2026",                   location: "USA (Venue TBC)",               dates: "Dec 2026 (TBC)",           prizePool: 300000,  gameType: "9-Ball (Teams)", registrationFee: 0,   tier: "Non-Ranking" as const, status: "Upcoming" as const,  description: "The greatest team event in pool — Europe vs USA, decided by invitation based on WNT rankings. Notorious for its electric atmosphere, passionate crowds, and match-deciding clutch performances under pressure." },
];

const SectionHeader = ({ overline, title, subtitle }: { overline: string; title: string; subtitle?: string }) => (
  <Box sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>
    <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, mb: 2, px: 2, py: 0.75, borderRadius: "6px", border: `1px solid ${COLORS.borderGold}`, background: COLORS.goldDim }}>
      <Box sx={{ width: 5, height: 5, background: COLORS.gold, transform: "rotate(45deg)" }} />
      <Typography sx={{ fontSize: "0.67rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: COLORS.gold }}>{overline}</Typography>
    </Box>
    <Typography variant="h2" sx={{ mb: subtitle ? 1.5 : 0, fontWeight: 700 }}>{title}</Typography>
    {subtitle && <Typography variant="body1" sx={{ maxWidth: 560, mx: "auto", color: COLORS.textSecondary }}>{subtitle}</Typography>}
    <Box sx={{ width: 56, height: 3, mx: "auto", mt: 2.5, borderRadius: 2, background: `linear-gradient(90deg, ${COLORS.green}, ${COLORS.gold})` }} />
  </Box>
);


const ProductCard = ({ offering, onAdd, onView }: { offering: CombinedOffering; onAdd: () => void; onView: () => void }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    style={{ height: "100%" }}
  >
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <Box sx={{ overflow: "hidden", position: "relative", flexShrink: 0 }}>
        <CardMedia
          component="img" image={offering.image} alt={offering.title}
          sx={{ height: 185, objectFit: "cover", transition: "transform 0.55s cubic-bezier(0.4,0,0.2,1)", "&:hover": { transform: "scale(1.07)" } }}
        />
        {/* Price badge */}
        <Box sx={{ position: "absolute", top: 10, right: 10, px: 1.5, py: 0.5, borderRadius: "8px", background: "rgba(8,10,9,0.85)", backdropFilter: "blur(8px)", border: `1px solid ${COLORS.glassBorder}` }}>
          <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem", fontWeight: 700, color: COLORS.gold, lineHeight: 1 }}>
            ${offering.price.toFixed(2)}
          </Typography>
        </Box>
        
        {offering.badge && (
          <Box sx={{ position: "absolute", top: 10, left: 10, px: 1.2, py: 0.35, borderRadius: "5px", background: COLORS.greenDim, border: `1px solid rgba(11,132,87,0.35)`, backdropFilter: "blur(8px)" }}>
            <Typography sx={{ fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.green }}>{offering.badge}</Typography>
          </Box>
        )}
        
        <Box sx={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 40, background: "linear-gradient(to top, rgba(8,10,9,0.9), transparent)" }} />
      </Box>

      <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column", p: 2.5, gap: 1 }}>
        <Chip label={offering.type} size="small" sx={{ alignSelf: "flex-start", bgcolor: COLORS.goldDim, color: COLORS.gold, border: `1px solid ${COLORS.borderGold}`, fontWeight: 700, fontSize: "0.6rem", letterSpacing: "0.08em", borderRadius: "5px" }} />
        <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem", fontWeight: 700, color: COLORS.textPrimary, lineHeight: 1.3 }}>
          {offering.title}
        </Typography>
        <Typography variant="body2" sx={{ flexGrow: 1, color: COLORS.textSecondary, fontSize: "0.8rem", lineHeight: 1.65 }}>
          {offering.desc}
        </Typography>
        <Stack direction="row" spacing={1} sx={{ pt: 1.5, borderTop: `1px solid ${COLORS.border}` }}>
          <Button variant="outlined" color="primary" size="small" fullWidth onClick={onView} sx={{ py: 0.8, fontSize: "0.78rem" }}>View</Button>
          <Button variant="contained" color="primary" size="small" fullWidth onClick={onAdd} sx={{ py: 0.8, fontSize: "0.78rem" }}>Add to Cart</Button>
        </Stack>
      </CardContent>
    </Card>
  </motion.div>
);


const ClubCard = ({ club, index }: { club: typeof worldClubs[0]; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ delay: (index % 3) * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    style={{ height: "100%" }}
  >
    <Box sx={{
      height: "100%", p: 3,
      background: COLORS.glassBase,
      backdropFilter: "blur(16px)",
      border: `1px solid ${COLORS.glassBorder}`,
      borderRadius: "16px",
      display: "flex", flexDirection: "column", gap: 1.5,
      transition: "border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s ease",
      "&:hover": {
        borderColor: COLORS.green,
        boxShadow: `0 16px 48px rgba(0,0,0,0.6), 0 0 0 1px ${COLORS.green}, 0 0 24px ${COLORS.greenGlow}`,
        transform: "translateY(-5px)",
      },
    }}>
     
      <Stack direction="row" alignItems="flex-start" justifyContent="space-between" gap={1}>
        <Box>
          <Stack direction="row" alignItems="center" gap={1} sx={{ mb: 0.5 }}>
            <Typography sx={{ fontSize: "1.4rem", lineHeight: 1 }}>{club.flag}</Typography>
            <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", fontWeight: 700, color: COLORS.textPrimary, lineHeight: 1.2 }}>
              {club.name}
            </Typography>
          </Stack>
          <Typography sx={{ fontSize: "0.75rem", color: COLORS.textSecondary }}>{club.location}</Typography>
        </Box>
        {/* Tables badge */}
        <Box sx={{ flexShrink: 0, textAlign: "center", p: "6px 12px", borderRadius: "8px", background: COLORS.greenDim, border: `1px solid rgba(11,132,87,0.25)` }}>
          <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem", fontWeight: 700, color: COLORS.green, lineHeight: 1 }}>{club.tables}</Typography>
          <Typography sx={{ fontSize: "0.55rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.textMuted }}>Tables</Typography>
        </Box>
      </Stack>

      {/* Desc */}
      <Typography sx={{ fontSize: "0.8rem", color: COLORS.textSecondary, lineHeight: 1.65, flexGrow: 1 }}>
        {club.desc}
      </Typography>

      {/* Footer */}
      <Box sx={{ pt: 1.5, borderTop: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Typography sx={{ fontSize: "0.68rem", color: COLORS.gold, fontWeight: 600 }}>Since {club.since}</Typography>
        <Typography sx={{ fontSize: "0.68rem", color: COLORS.textMuted, fontStyle: "italic" }}>{club.specialty}</Typography>
      </Box>
    </Box>
  </motion.div>
);

const Toast = ({ message }: { message: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 40, scale: 0.85 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 20, scale: 0.9 }}
    transition={{ type: "spring", stiffness: 280, damping: 22 }}
    style={{ position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)", zIndex: 9999 }}
  >
    <Box sx={{
      px: 3, py: 1.5,
      background: `linear-gradient(135deg, ${COLORS.bg3}, ${COLORS.bg4})`,
      border: `1px solid ${COLORS.green}`,
      backdropFilter: "blur(16px)", borderRadius: "12px",
      boxShadow: `0 8px 32px rgba(0,0,0,0.6), 0 0 0 1px ${COLORS.glassBorder}`,
      display: "flex", alignItems: "center", gap: 1.5, minWidth: 240, maxWidth: 380,
    }}>
      <Box sx={{ width: 8, height: 8, borderRadius: "50%", background: COLORS.green, flexShrink: 0, boxShadow: `0 0 8px ${COLORS.green}` }} />
      <Typography sx={{ fontSize: "0.875rem", fontWeight: 500, color: COLORS.textPrimary }}>{message}</Typography>
    </Box>
  </motion.div>
);


type TournamentFilter = { tier: string; discipline: string; status: string };

const TIER_FILTERS   = ["All", "Major", "Blue Ribbon", "Ranking", "Non-Ranking"];
const DISC_FILTERS   = ["All", "9-Ball", "Snooker", "10-Ball", "Teams"];
const STATUS_FILTERS = ["All", "Upcoming", "Completed"];

const FilterPill = ({
  label, active, onClick,
}: { label: string; active: boolean; onClick: () => void }) => (
  <Box
    onClick={onClick}
    sx={{
      px: 2, py: 0.85, borderRadius: "50px", cursor: "pointer",
      border: `1px solid ${active ? COLORS.green : COLORS.border}`,
      background: active ? COLORS.greenDim : "transparent",
      color: active ? COLORS.green : COLORS.textSecondary,
      fontSize: "0.78rem", fontWeight: active ? 700 : 400,
      letterSpacing: "0.03em",
      transition: "all 0.2s ease",
      userSelect: "none",
      "&:hover": { borderColor: COLORS.green, color: COLORS.green, background: COLORS.greenDim },
      whiteSpace: "nowrap",
    }}
  >
    {label}
  </Box>
);

function TournamentsSection({ tournamentsRef }: { tournamentsRef: React.RefObject<HTMLDivElement | null> }) {
  const [filters, setFilters] = useState<TournamentFilter>({ tier: "All", discipline: "All", status: "All" });

  const setFilter = useCallback((key: keyof TournamentFilter, val: string) => {
    setFilters((prev) => ({ ...prev, [key]: val }));
  }, []);

  const filtered = highValueTournaments.filter((t) => {
    const tierOk   = filters.tier === "All" || t.tier === filters.tier;
    const discOk   = filters.discipline === "All" || t.gameType.includes(filters.discipline);
    const statusOk = filters.status === "All" || t.status === filters.status;
    return tierOk && discOk && statusOk;
  });

  const totalPrize = filtered.reduce((s, t) => s + t.prizePool, 0);
  const upcomingCount = filtered.filter((t) => t.status === "Upcoming").length;

  return (
    <Box ref={tournamentsRef} id="section-tournaments" sx={{ py: { xs: 8, md: 12 }, bgcolor: COLORS.bg1, position: "relative", overflow: "hidden" }}>
      {/* Background orbs */}
      <Box sx={{ position: "absolute", top: "10%", right: "-5%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(11,132,87,0.05), transparent 70%)", pointerEvents: "none", zIndex: 0 }} />
      <Box sx={{ position: "absolute", bottom: "5%", left: "-8%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(201,168,76,0.04), transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
        <SectionHeader
          overline="Global Competition"
          title="World Tournaments"
          subtitle="16 elite events across the globe — from $29K ranking stops to $2.3M world championships."
        />

        
        <Box sx={{
          display: "flex", flexWrap: "wrap", gap: 2, justifyContent: "center", mb: 5,
        }}>
          {[
            { label: "Total Events", value: String(highValueTournaments.length) },
            { label: "Upcoming",     value: String(highValueTournaments.filter(t => t.status === "Upcoming").length) },
            { label: "Total Prize Money", value: `$${(highValueTournaments.reduce((s,t) => s+t.prizePool,0)/1000000).toFixed(1)}M` },
            { label: "Countries",    value: "12" },
          ].map((stat) => (
            <Box key={stat.label} sx={{
              px: 3, py: 1.5, borderRadius: "12px",
              background: COLORS.glassBase, border: `1px solid ${COLORS.glassBorder}`,
              backdropFilter: "blur(12px)", textAlign: "center", minWidth: 110,
            }}>
              <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", fontWeight: 700, color: COLORS.gold, lineHeight: 1 }}>{stat.value}</Typography>
              <Typography sx={{ fontSize: "0.62rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.textMuted, mt: 0.3 }}>{stat.label}</Typography>
            </Box>
          ))}
        </Box>

        
        <Box sx={{
          mb: 5, p: { xs: 2.5, md: 3 },
          background: COLORS.glassBase, backdropFilter: "blur(16px)",
          border: `1px solid ${COLORS.glassBorder}`, borderRadius: "16px",
        }}>
          <Stack spacing={2.5}>
            {/* Tier filter */}
            <Box>
              <Typography sx={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.textMuted, mb: 1.2 }}>
                Tournament Tier
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ gap: 1 }}>
                {TIER_FILTERS.map((t) => (
                  <FilterPill key={t} label={t} active={filters.tier === t} onClick={() => setFilter("tier", t)} />
                ))}
              </Stack>
            </Box>

           
            <Box>
              <Typography sx={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.textMuted, mb: 1.2 }}>
                Discipline
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ gap: 1 }}>
                {DISC_FILTERS.map((d) => (
                  <FilterPill key={d} label={d} active={filters.discipline === d} onClick={() => setFilter("discipline", d)} />
                ))}
              </Stack>
            </Box>

            
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 2 }}>
              <Box>
                <Typography sx={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.textMuted, mb: 1.2 }}>
                  Status
                </Typography>
                <Stack direction="row" spacing={1}>
                  {STATUS_FILTERS.map((s) => (
                    <FilterPill key={s} label={s} active={filters.status === s} onClick={() => setFilter("status", s)} />
                  ))}
                </Stack>
              </Box>

              
              <Box sx={{ textAlign: "right" }}>
                <Typography sx={{ fontSize: "0.75rem", color: COLORS.textSecondary }}>
                  <Box component="span" sx={{ fontWeight: 700, color: COLORS.textPrimary }}>{filtered.length}</Box> event{filtered.length !== 1 ? "s" : ""} matched
                </Typography>
                {filtered.length > 0 && (
                  <Typography sx={{ fontSize: "0.72rem", color: COLORS.textMuted }}>
                    Combined pool: <Box component="span" sx={{ color: COLORS.gold, fontWeight: 600 }}>${(totalPrize / 1000000).toFixed(2)}M</Box>
                    {" · "}<Box component="span" sx={{ color: COLORS.green, fontWeight: 600 }}>{upcomingCount} upcoming</Box>
                  </Typography>
                )}
              </Box>
            </Box>
          </Stack>
        </Box>

        
        {filtered.length === 0 ? (
          <Box sx={{ textAlign: "center", py: 10 }}>
            <Typography sx={{ fontSize: "2.5rem", mb: 2 }}>🎱</Typography>
            <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", color: COLORS.textSecondary }}>
              No tournaments match your filters
            </Typography>
            <Button variant="outlined" color="primary" sx={{ mt: 3 }}
              onClick={() => setFilters({ tier: "All", discipline: "All", status: "All" })}>
              Clear Filters
            </Button>
          </Box>
        ) : (
          <Grid container spacing={3} alignItems="stretch">
            {filtered.map((t) => (
              <Grid item xs={12} sm={6} lg={4} key={t.name}>
                <TournamentCard {...t} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
}

export default function Landing() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isCartVisible, setIsCartVisible] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(false);

  const gameTypesRef   = useRef<HTMLDivElement>(null);
  const productsRef    = useRef<HTMLDivElement>(null);
  const clubsRef       = useRef<HTMLDivElement>(null);
  const tournamentsRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (ref: RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      const y = ref.current.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  const handleOpenLogin    = () => { setIsRegisterModalOpen(false); setIsLoginModalOpen(true); };
  const handleOpenRegister = () => { setIsLoginModalOpen(false); setIsRegisterModalOpen(true); };
  // expose login opener for hero / future CTAs
  void handleOpenLogin;

  const handleLogin = async (data: LoginData) => {
    setIsAuthLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    setIsAuthLoading(false);
    if (data.password.length < 6) showToast("Login failed — password must be 6+ characters.");
    else { showToast(`Welcome back, ${data.identifier}! 👋`); setIsLoginModalOpen(false); }
  };

  const handleRegister = async (data: RegisterData) => {
    setIsAuthLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    setIsAuthLoading(false);
    if (data.password.length < 6) showToast("Password must be at least 6 characters.");
    else { showToast(`Welcome, ${data.username}! Check your inbox 📧`); setIsRegisterModalOpen(false); }
  };

  const handleAddToCart = (offering: CombinedOffering) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.title === offering.title);
      return exists
        ? prev.map((i) => i.title === offering.title ? { ...i, quantity: i.quantity + 1 } : i)
        : [...prev, { ...offering, quantity: 1 }];
    });
    showToast(`${offering.title} added to cart 🛒`);
  };

  const handleRemoveFromCart = (title: string) => {
    setCart((prev) => {
      const item = prev.find((i) => i.title === title);
      if (!item) return prev;
      if (item.quantity > 1) return prev.map((i) => i.title === title ? { ...i, quantity: i.quantity - 1 } : i);
      return prev.filter((i) => i.title !== title);
    });
  };

  const handleViewItem = (offering: CombinedOffering) => {
    const inCart = cart.find((i) => i.title === offering.title);
    if (inCart) { setIsCartVisible(true); showToast(`${offering.title} is in your cart 🛒`); }
    else showToast("Add this item to your cart first.");
  };

  const cartTotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <Box sx={{ bgcolor: COLORS.bg1, color: COLORS.textPrimary, minHeight: "100vh" }}>

      <LoginModal open={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)}
        onLogin={handleLogin} isLoading={isAuthLoading}
        onSwitchToRegister={handleOpenRegister} showToast={showToast} />
      <RegisterModal open={isRegisterModalOpen} onClose={() => setIsRegisterModalOpen(false)}
        onRegister={handleRegister} isLoading={isAuthLoading} onSwitchToLogin={handleOpenLogin} />

      <AnimatePresence>{toastMessage && <Toast message={toastMessage} />}</AnimatePresence>

      <Hero onPlayNowClick={() => scrollToSection(gameTypesRef)} onJoinTournamentClick={() => scrollToSection(tournamentsRef)} />

      
      <Box sx={{ position: "relative", overflow: "hidden", py: { xs: 10, md: 16 } }}>
        <Box sx={{
          position: "absolute", inset: 0, zIndex: 0,
          backgroundImage: "url(/about-image.jpeg)", backgroundSize: "cover", backgroundPosition: "center 40%",
          filter: "brightness(0.28) saturate(0.7)",
          "@keyframes subtleZoom": { "0%": { transform: "scale(1)" }, "100%": { transform: "scale(1.08)" } },
          animation: "subtleZoom 24s ease-in-out infinite alternate",
        }} />
        <Box sx={{ position: "absolute", inset: 0, zIndex: 1, background: "linear-gradient(135deg, rgba(8,10,9,0.75) 0%, rgba(11,132,87,0.06) 50%, rgba(8,10,9,0.9) 100%)" }} />
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={7}>
              <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, mb: 3, px: 2, py: 0.75, borderRadius: "6px", border: `1px solid ${COLORS.borderGold}`, background: COLORS.goldDim }}>
                <Box sx={{ width: 5, height: 5, background: COLORS.gold, transform: "rotate(45deg)" }} />
                <Typography sx={{ fontSize: "0.67rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: COLORS.gold }}>The Champion's Philosophy</Typography>
              </Box>
              <Typography variant="h2" sx={{ mb: 4, fontWeight: 700 }}>
                Mindset of a{" "}
                <Box component="span" sx={{ color: "transparent", backgroundImage: `linear-gradient(135deg, ${COLORS.green}, ${COLORS.gold})`, backgroundClip: "text", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  Champion
                </Box>
              </Typography>
              <Box sx={{ mb: 4, p: { xs: 3, md: 4 }, background: "rgba(16,24,18,0.78)", backdropFilter: "blur(12px)", borderRadius: "16px", borderLeft: `4px solid ${COLORS.green}`, boxShadow: "0 8px 32px rgba(0,0,0,0.5)" }}>
                <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: { xs: "1.05rem", md: "1.15rem" }, fontStyle: "italic", fontWeight: 400, lineHeight: 1.85, color: "rgba(240,237,232,0.88)" }}>
                  Pool isn't just a game — it's a reflection of life itself. Every shot is a choice, every ball potted a step closer to victory. Luck may tip the balance, but true mastery lies in awareness, precision, and the courage to keep aiming.
                </Typography>
                <Divider sx={{ my: 2.5, borderColor: COLORS.border }} />
                <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: { xs: "1.05rem", md: "1.15rem" }, fontStyle: "italic", fontWeight: 400, lineHeight: 1.85, color: "rgba(240,237,232,0.88)" }}>
                  At our tables we celebrate growth, strategy, and connection. Every match tells a story of triumph, resilience, and the relentless pursuit of the perfect shot.
                </Typography>
              </Box>
              <Button variant="contained" color="primary" size="large" onClick={() => scrollToSection(productsRef)}
                sx={{ px: 5, py: 1.5, fontSize: "0.95rem", boxShadow: `0 6px 24px ${COLORS.greenGlow}` }}>
                View Our Gear
              </Button>
            </Grid>
            <Grid item xs={12} md={5}>
              <Stack spacing={3}>
                {[
                  { num: "128",  label: "World-class players",  desc: "Competing across all major events globally" },
                  { num: "$3M+", label: "Annual prize pools",   desc: "Distributed across 6 flagship tournaments" },
                  { num: "12",   label: "Elite clubs worldwide", desc: "From Manila to Manhattan to Melbourne" },
                ].map((stat, i) => (
                  <motion.div key={stat.label} initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                    <Box sx={{ p: 3, background: "rgba(16,24,18,0.7)", backdropFilter: "blur(12px)", border: `1px solid ${COLORS.glassBorder}`, borderRadius: "14px", display: "flex", alignItems: "center", gap: 3 }}>
                      <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.4rem", fontWeight: 700, lineHeight: 1, flexShrink: 0, color: "transparent", backgroundImage: `linear-gradient(135deg, ${COLORS.green}, ${COLORS.gold})`, backgroundClip: "text", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                        {stat.num}
                      </Typography>
                      <Box>
                        <Typography sx={{ fontWeight: 600, fontSize: "0.9rem", color: COLORS.textPrimary, mb: 0.25 }}>{stat.label}</Typography>
                        <Typography sx={{ fontSize: "0.78rem", color: COLORS.textSecondary }}>{stat.desc}</Typography>
                      </Box>
                    </Box>
                  </motion.div>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <div className="section-glow-divider" />

      
      <Box ref={gameTypesRef} id="section-game-types" sx={{ bgcolor: COLORS.bg2 }}>
        <GameTypes />
      </Box>

      <div className="section-glow-divider" />

     
      <Box ref={productsRef} id="section-products" sx={{ py: { xs: 8, md: 12 }, bgcolor: COLORS.bg1 }}>
        <Container maxWidth="xl">
          <SectionHeader
            overline="Equipment & Gear"
            title="Professional Equipment"
            subtitle="Sourced from Predator, Brunswick, McDermott, Aramith, and the world's leading billiards manufacturers."
          />

          <AnimatePresence>
            {cart.length > 0 && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                <Box sx={{ display: "flex", justifyContent: "center", mb: 5 }}>
                  <Button variant={isCartVisible ? "contained" : "outlined"} color="primary"
                    onClick={() => setIsCartVisible(!isCartVisible)}
                    startIcon={<ShoppingCartIcon />} sx={{ px: 4, py: 1.2 }}>
                    {isCartVisible ? "Hide Cart" : `Cart — ${cartCount} item${cartCount !== 1 ? "s" : ""}`}
                  </Button>
                </Box>
              </motion.div>
            )}
          </AnimatePresence>

          <Grid container spacing={3} alignItems="stretch">
            {combinedOfferings.map((offering, i) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={i}>
                <ProductCard offering={offering} onAdd={() => handleAddToCart(offering)} onView={() => handleViewItem(offering)} />
              </Grid>
            ))}
          </Grid>

          <Collapse in={isCartVisible}>
            <Box sx={{ mt: 6, p: { xs: 3, md: 4 }, background: COLORS.glassBase, backdropFilter: "blur(16px)", border: `1px solid ${COLORS.green}`, borderRadius: "20px", boxShadow: `0 16px 48px rgba(0,0,0,0.5)` }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between" mb={3}>
                <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", fontWeight: 700, color: COLORS.textPrimary }}>Your Cart</Typography>
                <Typography sx={{ fontSize: "0.75rem", color: COLORS.textMuted, letterSpacing: "0.1em", textTransform: "uppercase" }}>{cartCount} item{cartCount !== 1 ? "s" : ""}</Typography>
              </Stack>
              <Stack spacing={0.5}>
                {cart.map((item, i) => (
                  <Box key={i} sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", py: 1.5, px: 2, borderRadius: "10px", "&:hover": { bgcolor: COLORS.glassHover }, transition: "background 0.2s" }}>
                    <Stack direction="row" alignItems="center" spacing={1.5}>
                      <IconButton size="small" onClick={() => handleRemoveFromCart(item.title)}
                        sx={{ color: "rgba(244,67,54,0.7)", "&:hover": { color: "#f44336", bgcolor: "rgba(244,67,54,0.1)" }, p: 0.5 }}>
                        <DeleteIcon sx={{ fontSize: 16 }} />
                      </IconButton>
                      <Typography sx={{ fontSize: "0.875rem", color: COLORS.textPrimary }}>
                        {item.title}
                        <Box component="span" sx={{ ml: 1, fontSize: "0.75rem", color: COLORS.textMuted }}>×{item.quantity}</Box>
                      </Typography>
                    </Stack>
                    <Typography sx={{ fontWeight: 700, fontSize: "0.9rem", color: COLORS.textPrimary }}>${(item.price * item.quantity).toFixed(2)}</Typography>
                  </Box>
                ))}
              </Stack>
              <Divider sx={{ my: 2.5, borderColor: COLORS.border }} />
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography sx={{ fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.textMuted }}>Total</Typography>
                <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", fontWeight: 700, color: COLORS.gold }}>${cartTotal.toFixed(2)}</Typography>
              </Stack>
              <Button variant="contained" color="primary" fullWidth size="large" sx={{ py: 1.4, fontSize: "0.95rem" }}>Proceed to Checkout</Button>
            </Box>
          </Collapse>
        </Container>
      </Box>

      <div className="section-glow-divider" />

      
      <Box ref={clubsRef} id="section-clubs" sx={{ py: { xs: 8, md: 12 }, bgcolor: COLORS.bg2, position: "relative", overflow: "hidden" }}>
        <Box sx={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 700, height: 400, borderRadius: "50%", zIndex: 0, background: "radial-gradient(ellipse, rgba(11,132,87,0.06), transparent 70%)", pointerEvents: "none" }} />
        <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
          <SectionHeader
            overline="Global Community"
            title="World-Class Clubs"
            subtitle="From the pool halls of Manila to the snooker rooms of Sheffield — find your home table."
          />
          <Grid container spacing={3} alignItems="stretch">
            {worldClubs.map((club, i) => (
              <Grid item xs={12} sm={6} lg={4} key={club.name}>
                <ClubCard club={club} index={i} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <div className="section-glow-divider" />

      
      <TournamentsSection tournamentsRef={tournamentsRef} />

      <div className="section-glow-divider" />

      
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: COLORS.bg2 }}>
        <Container maxWidth="md">
          <QuoteCarousel />
        </Container>
      </Box>

      <div className="section-glow-divider" />

      
      <Box component="footer" sx={{ bgcolor: COLORS.bg0, pt: 10, pb: 6, borderTop: `1px solid ${COLORS.border}` }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} sx={{ mb: 8 }}>
            <Grid item xs={12} md={4}>
              <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 2 }}>
                <Box sx={{ width: 36, height: 36, borderRadius: "50%", bgcolor: COLORS.green, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Typography sx={{ fontWeight: 900, fontSize: "1rem", color: "#fff" }}>8</Typography>
                </Box>
                <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", fontWeight: 700, letterSpacing: "0.06em", color: COLORS.textPrimary }}>POOLLY</Typography>
              </Stack>
              <Typography variant="body2" sx={{ color: COLORS.textSecondary, lineHeight: 1.75, mb: 3, maxWidth: 280 }}>
                The premier platform for pool enthusiasts — elite equipment, global tournaments, and a vibrant worldwide community.
              </Typography>
              <Stack direction="row" spacing={1}>
                {["𝕏", "in", "▶"].map((icon) => (
                  <Box key={icon} sx={{ width: 36, height: 36, borderRadius: "8px", border: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: "0.85rem", color: COLORS.textMuted, transition: "all 0.2s", "&:hover": { borderColor: COLORS.green, color: COLORS.green, bgcolor: COLORS.greenDim } }}>
                    {icon}
                  </Box>
                ))}
              </Stack>
            </Grid>
            <Grid item xs={6} md={2}>
              <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.gold, mb: 2.5 }}>Platform</Typography>
              <Stack spacing={1.5}>
                {["About Us", "Game Types", "Tournaments", "Equipment", "Clubs"].map((link) => (
                  <Typography key={link} sx={{ fontSize: "0.875rem", color: COLORS.textSecondary, cursor: "pointer", "&:hover": { color: COLORS.textPrimary }, transition: "color 0.2s" }}>{link}</Typography>
                ))}
              </Stack>
            </Grid>
            <Grid item xs={6} md={2}>
              <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.gold, mb: 2.5 }}>Support</Typography>
              <Stack spacing={1.5}>
                {["Contact Us", "Rules & Help", "Shipping Info", "Returns", "Privacy"].map((link) => (
                  <Typography key={link} sx={{ fontSize: "0.875rem", color: COLORS.textSecondary, cursor: "pointer", "&:hover": { color: COLORS.textPrimary }, transition: "color 0.2s" }}>{link}</Typography>
                ))}
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.gold, mb: 2.5 }}>Stay in the Game</Typography>
              <Typography variant="body2" sx={{ color: COLORS.textSecondary, mb: 3, lineHeight: 1.7 }}>Tournament alerts, gear drops, and exclusive community updates — straight to your inbox.</Typography>
              <Box sx={{ display: "flex" }}>
                <TextField
                  type="email" placeholder="your@email.com"
                  value={newsletterEmail} onChange={(e) => setNewsletterEmail(e.target.value)}
                  size="small"
                  sx={{
                    flex: 1,
                    "& .MuiOutlinedInput-root": { borderRadius: "10px 0 0 10px", bgcolor: COLORS.bg3, "& fieldset": { borderColor: COLORS.border, borderRight: "none" }, "&:hover fieldset": { borderColor: COLORS.green, borderRight: "none" }, "&.Mui-focused fieldset": { borderColor: COLORS.green, borderRight: "none" } },
                    "& .MuiInputBase-input": { color: COLORS.textPrimary, fontSize: "0.85rem", py: "10px" },
                  }}
                />
                <Button variant="contained" color="primary"
                  onClick={() => {
                    if (newsletterEmail.includes("@") && newsletterEmail.includes(".")) { showToast("Subscribed! 📧"); setNewsletterEmail(""); }
                    else showToast("Please enter a valid email.");
                  }}
                  sx={{ borderRadius: "0 10px 10px 0", px: 2.5, py: "10px", fontSize: "0.82rem", whiteSpace: "nowrap", minWidth: "auto" }}>
                  Subscribe
                </Button>
              </Box>
            </Grid>
          </Grid>
          <Divider sx={{ borderColor: COLORS.border, mb: 4 }} />
          <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems="center" spacing={2}>
            <Typography sx={{ fontSize: "0.75rem", color: COLORS.textMuted }}>© {new Date().getFullYear()} Poolly. All rights reserved.</Typography>
            <Stack direction="row" spacing={3}>
              {["Terms", "Privacy", "Cookies"].map((l) => (
                <Typography key={l} sx={{ fontSize: "0.75rem", color: COLORS.textMuted, cursor: "pointer", "&:hover": { color: COLORS.textSecondary }, transition: "color 0.2s" }}>{l}</Typography>
              ))}
            </Stack>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
