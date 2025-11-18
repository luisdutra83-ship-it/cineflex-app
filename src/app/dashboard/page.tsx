"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import type { Movie, Subscription } from "@/lib/supabase";
import { Play, LogOut, Star, Clock, Calendar, AlertCircle } from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    setUser(user);
    await loadData(user.id);
  };

  const loadData = async (userId: string) => {
    try {
      // Carregar assinatura
      const { data: subData } = await supabase
        .from("subscriptions")
        .select("*")
        .eq("user_id", userId)
        .single();

      setSubscription(subData);

      // Verificar se assinatura está ativa ou em trial
      if (
        subData &&
        (subData.status === "trial" || subData.status === "active")
      ) {
        // Carregar filmes
        const { data: moviesData } = await supabase
          .from("movies")
          .select("*")
          .order("created_at", { ascending: false });

        setMovies(moviesData || []);
      }
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  const getSubscriptionStatus = () => {
    if (!subscription) return null;

    if (subscription.status === "trial") {
      const daysLeft = Math.ceil(
        (new Date(subscription.trial_end_date!).getTime() - Date.now()) /
          (1000 * 60 * 60 * 24)
      );
      return {
        text: `Trial - ${daysLeft} dias restantes`,
        color: "bg-green-500/20 border-green-500/50 text-green-300",
      };
    }

    if (subscription.status === "active") {
      return {
        text: "Assinatura Ativa",
        color: "bg-blue-500/20 border-blue-500/50 text-blue-300",
      };
    }

    if (subscription.status === "expired" || subscription.status === "cancelled") {
      return {
        text: "Assinatura Expirada",
        color: "bg-red-500/20 border-red-500/50 text-red-300",
      };
    }

    return null;
  };

  const statusInfo = getSubscriptionStatus();
  const hasAccess =
    subscription?.status === "trial" || subscription?.status === "active";

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-pink-900 flex items-center justify-center">
        <div className="text-white text-xl">Carregando...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-pink-900">
      {/* Header */}
      <header className="bg-black/50 backdrop-blur-sm border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Play className="w-8 h-8 fill-purple-500 text-purple-500" />
            <h1 className="text-2xl font-bold text-white">CineFlex</h1>
          </div>

          <div className="flex items-center gap-4">
            {statusInfo && (
              <div
                className={`px-4 py-2 rounded-full border text-sm font-semibold ${statusInfo.color}`}
              >
                {statusInfo.text}
              </div>
            )}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {!hasAccess ? (
          <div className="text-center py-20">
            <div className="bg-red-500/20 border border-red-500/50 rounded-2xl p-8 max-w-2xl mx-auto">
              <AlertCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-white mb-4">
                Assinatura Expirada
              </h2>
              <p className="text-gray-300 mb-6">
                Sua assinatura expirou. Renove agora para continuar assistindo!
              </p>
              <button
                onClick={() => router.push("/")}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-lg font-semibold"
              >
                Renovar Assinatura
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">
                Bem-vindo, {user?.user_metadata?.full_name || "Usuário"}!
              </h2>
              <p className="text-gray-300">
                Explore nosso catálogo de filmes e séries
              </p>
            </div>

            {/* Filmes em Destaque */}
            <section className="mb-12">
              <h3 className="text-2xl font-bold text-white mb-6">
                Em Destaque
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {movies
                  .filter((m) => m.is_featured)
                  .map((movie) => (
                    <div
                      key={movie.id}
                      className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:bg-white/10 transition-all duration-300 hover:scale-105 cursor-pointer"
                    >
                      <div className="relative aspect-[2/3] overflow-hidden">
                        <img
                          src={movie.thumbnail_url || ""}
                          alt={movie.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                          <button className="w-full bg-white/20 backdrop-blur-sm text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-white/30 transition-colors">
                            <Play className="w-5 h-5" />
                            Assistir
                          </button>
                        </div>
                      </div>
                      <div className="p-4">
                        <h4 className="text-white font-semibold text-lg mb-2">
                          {movie.title}
                        </h4>
                        <div className="flex items-center gap-4 text-sm text-gray-400 mb-2">
                          {movie.rating && (
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span>{movie.rating}</span>
                            </div>
                          )}
                          {movie.release_year && (
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              <span>{movie.release_year}</span>
                            </div>
                          )}
                          {movie.duration && (
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              <span>{movie.duration}min</span>
                            </div>
                          )}
                        </div>
                        {movie.genre && (
                          <span className="inline-block px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs">
                            {movie.genre}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </section>

            {/* Todos os Filmes */}
            <section>
              <h3 className="text-2xl font-bold text-white mb-6">
                Catálogo Completo
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {movies.map((movie) => (
                  <div
                    key={movie.id}
                    className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:bg-white/10 transition-all duration-300 hover:scale-105 cursor-pointer"
                  >
                    <div className="relative aspect-[2/3] overflow-hidden">
                      <img
                        src={movie.thumbnail_url || ""}
                        alt={movie.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                        <button className="w-full bg-white/20 backdrop-blur-sm text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-white/30 transition-colors">
                          <Play className="w-5 h-5" />
                          Assistir
                        </button>
                      </div>
                    </div>
                    <div className="p-4">
                      <h4 className="text-white font-semibold mb-2">
                        {movie.title}
                      </h4>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        {movie.rating && (
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            <span>{movie.rating}</span>
                          </div>
                        )}
                        {movie.release_year && <span>{movie.release_year}</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
