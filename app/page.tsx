"use client";

import { useMemo, useState } from "react";
import {
  Search, Play, Heart, X, ChevronRight, Star, Clapperboard,
  Home, Compass, Bookmark, Sparkles, Film, ArrowLeft, Info,
} from "lucide-react";

type Movie = {
  id: number;
  title: string;
  year: number;
  rating: string;
  genre: string;
  duration: string;
  poster: string;
  backdrop: string;
  synopsis: string;
  streamUid: string;
  featured?: boolean;
};

const movies: Movie[] = [
  {
    id: 1, title: "มนต์รักริมคลอง", year: 2569, rating: "8.8",
    genre: "โรแมนติก", duration: "1 ชม. 52 นาที",
    poster: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=700",
    backdrop: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1600",
    synopsis: "เรื่องราวความรักอบอุ่นในชุมชนริมคลอง เมื่อคนสองคนที่ต่างมีความฝันได้กลับมาพบกันอีกครั้ง",
    streamUid: "", featured: true,
  },
  {
    id: 2, title: "เงาในคืนฝน", year: 2569, rating: "8.6",
    genre: "ระทึกขวัญ", duration: "1 ชม. 45 นาที",
    poster: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=700",
    backdrop: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1600",
    synopsis: "คืนฝนตกคืนหนึ่งพาคนในหมู่บ้านเล็ก ๆ ไปพบกับความลับที่ถูกเก็บซ่อนไว้มานาน",
    streamUid: "",
  },
  {
    id: 3, title: "ภารกิจพิชิตใจ", year: 2568, rating: "8.4",
    genre: "คอมเมดี้", duration: "1 ชม. 38 นาที",
    poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=700",
    backdrop: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1600",
    synopsis: "ภารกิจสุดป่วนของเพื่อนสนิทที่ต้องร่วมมือกันแก้ปัญหา และเรียนรู้ความหมายของมิตรภาพ",
    streamUid: "",
  },
  {
    id: 4, title: "เสียงจากปลายฟ้า", year: 2568, rating: "9.0",
    genre: "ดราม่า", duration: "2 ชม. 05 นาที",
    poster: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=700",
    backdrop: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1600",
    synopsis: "การเดินทางกลับบ้านทำให้หญิงสาวได้ทบทวนครอบครัว ความทรงจำ และความฝันที่เคยหล่นหาย",
    streamUid: "",
  },
  {
    id: 5, title: "นักสืบตลาดเก่า", year: 2567, rating: "8.2",
    genre: "สืบสวน", duration: "1 ชม. 56 นาที",
    poster: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=700",
    backdrop: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1600",
    synopsis: "คดีปริศนาในตลาดเก่าทำให้นักสืบมือใหม่ต้องตามหาความจริงท่ามกลางเบาะแสที่คาดไม่ถึง",
    streamUid: "",
  },
  {
    id: 6, title: "ฤดูที่เราเติบโต", year: 2567, rating: "8.7",
    genre: "ดราม่า", duration: "1 ชม. 49 นาที",
    poster: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=700",
    backdrop: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1600",
    synopsis: "เรื่องราวของกลุ่มเพื่อนที่เติบโตไปพร้อมกับความเปลี่ยนแปลง และการเลือกเส้นทางชีวิตของตัวเอง",
    streamUid: "",
  },
];

const categories = ["ทั้งหมด", "โรแมนติก", "ระทึกขวัญ", "คอมเมดี้", "ดราม่า", "สืบสวน"];

const customerCode = process.env.NEXT_PUBLIC_CLOUDFLARE_CUSTOMER_CODE;

export default function MovieHub() {
  const [page, setPage] = useState<"home" | "search" | "saved">("home");
  const [category, setCategory] = useState("ทั้งหมด");
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [selected, setSelected] = useState<Movie | null>(null);
  const [player, setPlayer] = useState<Movie | null>(null);

  const filtered = useMemo(() => movies.filter((movie) => {
    const matchCategory = category === "ทั้งหมด" || movie.genre === category;
    const matchSearch = `${movie.title} ${movie.genre} ${movie.synopsis}`
      .toLowerCase().includes(search.toLowerCase());
    const matchSaved = page !== "saved" || favorites.includes(movie.id);
    return matchCategory && matchSearch && matchSaved;
  }), [category, search, page, favorites]);

  function toggleFavorite(id: number) {
    setFavorites((old) => old.includes(id) ? old.filter((x) => x !== id) : [...old, id]);
  }

  function openPlayer(movie: Movie) {
    setSelected(null);
    setPlayer(movie);
  }

  return (
    <main className="min-h-screen bg-[#070b14] text-white selection:bg-cyan-400/30">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/3 h-[500px] w-[500px] rounded-full bg-blue-600/15 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto min-h-screen max-w-[1440px] px-4 pb-28 sm:px-7 lg:px-10">
        <header className="sticky top-0 z-40 -mx-4 border-b border-white/[0.07] bg-[#070b14]/85 px-4 backdrop-blur-2xl sm:-mx-7 sm:px-7 lg:-mx-10 lg:px-10">
          <div className="mx-auto flex h-[76px] max-w-[1360px] items-center justify-between gap-4">
            <button onClick={() => { setPage("home"); setSearch(""); }} className="flex shrink-0 items-center gap-3 text-left">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300 to-blue-700 shadow-lg shadow-cyan-500/20">
                <Clapperboard size={23} className="text-white" />
              </span>
              <span>
                <span className="block text-xl font-black tracking-tight">Movie<span className="text-cyan-300">Hub</span></span>
                <span className="block text-[9px] font-semibold tracking-[.28em] text-slate-500">THAI CINEMA · 2026</span>
              </span>
            </button>

            <nav className="hidden items-center gap-2 md:flex">
              <NavButton active={page === "home"} onClick={() => setPage("home")} icon={<Home size={16} />}>หน้าหลัก</NavButton>
              <NavButton active={page === "search"} onClick={() => setPage("search")} icon={<Compass size={16} />}>ค้นหาหนัง</NavButton>
              <NavButton active={page === "saved"} onClick={() => setPage("saved")} icon={<Bookmark size={16} />}>รายการโปรด</NavButton>
            </nav>
