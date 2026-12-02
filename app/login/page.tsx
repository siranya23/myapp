"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import {
  Film,
  User,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  Loader2,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const makeEmail = (value: string) =>
    `${value.trim().toLowerCase()}@moviehub.local`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");

    const cleanUsername = username.trim();

    if (!/^[a-zA-Z0-9_]{3,30}$/.test(cleanUsername)) {
      setMessage("Username ต้องมี 3–30 ตัวอักษร ใช้ภาษาอังกฤษ ตัวเลข หรือ _");
      return;
    }

    if (password.length < 8) {
      setMessage("รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร");
      return;
    }

    setLoading(true);

    try {
      const email = makeEmail(cleanUsername);

      if (mode === "register") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        });

        if (error) throw error;

        if (!data.user) {
          throw new Error("ไม่สามารถสร้างบัญชีได้");
        }

        const { error: profileError } = await supabase
          .from("tbluser")
          .insert({
            id: data.user.id,
            username: cleanUsername,
          });

        if (profileError) {
          throw profileError;
        }

        setMessage(
          data.session
            ? "สมัครสมาชิกสำเร็จ!"
            : "สมัครสำเร็จ กรุณาตรวจสอบอีเมลเพื่อยืนยันบัญชี"
        );

        if (data.session) {
          router.replace("/");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        router.replace("/");
        router.refresh();
      }
    } catch (error: unknown) {
      setMessage(
        error instanceof Error ? error.message : "เกิดข้อผิดพลาด"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#050b18] text-white flex items-center justify-center p-5 relative overflow-hidden">
      <div className="absolute w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full -top-32 -left-20" />
      <div className="absolute w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full -bottom-32 -right-20" />

      <div className="w-full max-w-md relative">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-8"
        >
          <ArrowLeft size={18} />
          กลับหน้าหลัก
        </button>

        <div className="bg-[#101a2c] border border-white/10 rounded-3xl p-7 shadow-2xl">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Film size={32} />
            </div>

            <h1 className="text-3xl font-black mt-4">
              MOVIE<span className="text-cyan-400">HUB</span>
            </h1>

            <p className="text-gray-400 text-sm mt-2">
              โลกแห่งภาพยนตร์อยู่ที่นี่
            </p>
          </div>

          <div className="grid grid-cols-2 bg-[#080f1e] rounded-xl p-1 mb-6">
            <button
              onClick={() => {
                setMode("login");
                setMessage("");
              }}
              className={`py-3 rounded-lg font-semibold ${
                mode === "login"
                  ? "bg-cyan-500 text-white"
                  : "text-gray-400"
              }`}
            >
              เข้าสู่ระบบ
            </button>

            <button
              onClick={() => {
                setMode("register");
                setMessage("");
              }}
              className={`py-3 rounded-lg font-semibold ${
                mode === "register"
                  ? "bg-cyan-500 text-white"
                  : "text-gray-400"
              }`}
            >
              สมัครสมาชิก
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-sm text-gray-300 mb-2 block">
                Username
              </label>

              <div className="flex items-center bg-[#080f1e] border border-white/10 rounded-xl px-4 focus-within:border-cyan-400">
                <User className="text-gray-500" size={19} />
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="กรอกชื่อผู้ใช้"
                  className="w-full bg-transparent outline-none p-4 text-white"
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-300 mb-2 block">
                Password
              </label>

              <div className="flex items-center bg-[#080f1e] border border-white/10 rounded-xl px-4 focus-within:border-cyan-400">
                <Lock className="text-gray-500" size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="กรอกรหัสผ่าน"
                  className="w-full bg-transparent outline-none p-4 text-white"
                  autoComplete={
                    mode === "login" ? "current-password" : "new-password"
                  }
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400"
                  aria-label="แสดงหรือซ่อนรหัสผ่าน"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {message && (
              <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 p-3 rounded-xl text-sm break-words">
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-90 disabled:opacity-50 rounded-xl py-4 font-bold flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  กำลังดำเนินการ...
                </>
              ) : mode === "login" ? (
                "เข้าสู่ระบบ"
              ) : (
                "สร้างบัญชี MovieHub"
              )}
            </button>
          </form>

          <p className="text-center text-xs text-gray-500 mt-7">
            © 2026 MovieHub. All rights reserved.
          </p>
        </div>
      </div>
    </main>
  );
}