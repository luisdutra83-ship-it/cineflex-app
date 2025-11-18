"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import type { Movie, Subscription, Profile } from "@/lib/supabase";
import {
  Play,
  LogOut,
  Plus,
  Trash2,
  Users,
  Film,
  DollarSign,
  AlertCircle,
  X,
} from "lucide-react";

export default function AdminPage() {
  const router = useRouter();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddMovie, setShowAddMovie] = useState(false);
  const [user, setUser] = useState<any>(null);

  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    thumbnail_url: "",
    video_url: "",
    duration: "",
    genre: "",
    release_year: "",
    rating: "",
    is_featured: false,
  });

  useEffect(() => {
    checkAdmin();
  }, []);

  const checkAdmin = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    // Verificar se é admin
    const { data: profile } = await supabase
      .from("profiles")
      .select("is_admin")
      .eq("id", user.id)
      .single();

    if (!profile?.is_admin) {
      router.push("/dashboard");
      return;
    }

    setUser(user);
    await loadData();
  };

  const loadData = async () => {
    try {
      // Carregar filmes
      const { data: moviesData } = await supabase
        .from("movies")
        .select("*")
        .order("created_at", { ascending: false });

      setMovies(moviesData || []);

      // Carregar assinaturas
      const { data: subsData } = await supabase
        .from("subscriptions")
        .select("*")
        .order("created_at", { ascending: false });

      setSubscriptions(subsData || []);

      // Carregar perfis
      const { data: profilesData } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });

      setProfiles(profilesData || []);
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddMovie = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const { error } = await supabase.from("movies").insert({
        title: newMovie.title,
        description: newMovie.description,
        thumbnail_url: newMovie.thumbnail_url,
        video_url: newMovie.video_url,
        duration: newMovie.duration ? parseInt(newMovie.duration) : null,
        genre: newMovie.genre,
        release_year: newMovie.release_year
          ? parseInt(newMovie.release_year)
          : null,
        rating: newMovie.rating ? parseFloat(newMovie.rating) : null,
        is_featured: newMovie.is_featured,
        added_by: user?.id,
      });

      if (error) throw error;

      setShowAddMovie(false);
      setNewMovie({
        title: "",
        description: "",
        thumbnail_url: "",
        video_url: "",
        duration: "",
        genre: "",
        release_year: "",
        rating: "",
        is_featured: false,
      });

      await loadData();
    } catch (error: any) {
      alert("Erro ao adicionar filme: " + error.message);
    }
  };

  const handleDeleteMovie = async (id: string) => {
    if (!confirm("Tem certeza que deseja deletar este filme?")) return;

    try {
      const { error } = await supabase.from("movies").delete().eq("id", id);

      if (error) throw error;

      await loadData();
    } catch (error: any) {
      alert("Erro ao deletar filme: " + error.message);
    }
  };

  const handleCancelSubscription = async (id: string) => {
    if (!confirm("Tem certeza que deseja cancelar esta assinatura?")) return;

    try {
      const { error } = await supabase
        .from("subscriptions")
        .update({
          status: "cancelled",
          auto_renew: false,
          updated_at: new Date().toISOString(),
        })
        .eq("id", id);

      if (error) throw error;

      await loadData();
    } catch (error: any) {
      alert("Erro ao cancelar assinatura: " + error.message);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  const stats = {
    totalUsers: profiles.length,
    activeSubscriptions: subscriptions.filter(
      (s) => s.status === "active" || s.status === "trial"
    ).length,
    totalMovies: movies.length,
    totalRevenue: subscriptions.filter((s) => s.status === "active").length * 29.9,
  };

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
            <h1 className="text-2xl font-bold text-white">
              CineFlex <span className="text-purple-400">Admin</span>
            </h1>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sair
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <div className="flex items-center gap-4">
              <div className="bg-blue-500/20 p-3 rounded-lg">
                <Users className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Total de Usuários</p>
                <p className="text-white text-2xl font-bold">{stats.totalUsers}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <div className="flex items-center gap-4">
              <div className="bg-green-500/20 p-3 rounded-lg">
                <DollarSign className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Assinaturas Ativas</p>
                <p className="text-white text-2xl font-bold">
                  {stats.activeSubscriptions}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <div className="flex items-center gap-4">
              <div className="bg-purple-500/20 p-3 rounded-lg">
                <Film className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Total de Filmes</p>
                <p className="text-white text-2xl font-bold">{stats.totalMovies}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <div className="flex items-center gap-4">
              <div className="bg-yellow-500/20 p-3 rounded-lg">
                <DollarSign className="w-6 h-6 text-yellow-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Receita Mensal</p>
                <p className="text-white text-2xl font-bold">
                  R$ {stats.totalRevenue.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filmes */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Gerenciar Filmes</h2>
            <button
              onClick={() => setShowAddMovie(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-4 py-2 rounded-lg font-semibold transition-all"
            >
              <Plus className="w-5 h-5" />
              Adicionar Filme
            </button>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-white/5">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                      Título
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                      Gênero
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                      Ano
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                      Nota
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                      Destaque
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                      Ações
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {movies.map((movie) => (
                    <tr key={movie.id} className="hover:bg-white/5">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                        {movie.title}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                        {movie.genre || "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                        {movie.release_year || "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                        {movie.rating || "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {movie.is_featured ? (
                          <span className="px-2 py-1 bg-green-500/20 text-green-300 rounded-full text-xs">
                            Sim
                          </span>
                        ) : (
                          <span className="px-2 py-1 bg-gray-500/20 text-gray-400 rounded-full text-xs">
                            Não
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <button
                          onClick={() => handleDeleteMovie(movie.id)}
                          className="text-red-400 hover:text-red-300 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Assinaturas */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">
            Gerenciar Assinaturas
          </h2>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-white/5">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                      Usuário
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                      Data Início
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                      Data Fim
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                      Auto-Renovar
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                      Ações
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {subscriptions.map((sub) => {
                    const profile = profiles.find((p) => p.id === sub.user_id);
                    return (
                      <tr key={sub.id} className="hover:bg-white/5">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                          {profile?.email || "N/A"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <span
                            className={`px-2 py-1 rounded-full text-xs ${
                              sub.status === "trial"
                                ? "bg-green-500/20 text-green-300"
                                : sub.status === "active"
                                ? "bg-blue-500/20 text-blue-300"
                                : "bg-red-500/20 text-red-300"
                            }`}
                          >
                            {sub.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                          {sub.trial_start_date
                            ? new Date(sub.trial_start_date).toLocaleDateString()
                            : sub.subscription_start_date
                            ? new Date(
                                sub.subscription_start_date
                              ).toLocaleDateString()
                            : "-"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                          {sub.trial_end_date
                            ? new Date(sub.trial_end_date).toLocaleDateString()
                            : sub.subscription_end_date
                            ? new Date(
                                sub.subscription_end_date
                              ).toLocaleDateString()
                            : "-"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {sub.auto_renew ? (
                            <span className="px-2 py-1 bg-green-500/20 text-green-300 rounded-full text-xs">
                              Sim
                            </span>
                          ) : (
                            <span className="px-2 py-1 bg-gray-500/20 text-gray-400 rounded-full text-xs">
                              Não
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {sub.status !== "cancelled" && (
                            <button
                              onClick={() => handleCancelSubscription(sub.id)}
                              className="text-red-400 hover:text-red-300 transition-colors"
                            >
                              Cancelar
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      {/* Modal Adicionar Filme */}
      {showAddMovie && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-purple-900/90 to-pink-900/90 border border-white/20 rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white">
                Adicionar Novo Filme
              </h3>
              <button
                onClick={() => setShowAddMovie(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleAddMovie} className="space-y-4">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Título *
                </label>
                <input
                  type="text"
                  required
                  value={newMovie.title}
                  onChange={(e) =>
                    setNewMovie({ ...newMovie, title: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Nome do filme"
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Descrição
                </label>
                <textarea
                  value={newMovie.description}
                  onChange={(e) =>
                    setNewMovie({ ...newMovie, description: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Sinopse do filme"
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  URL da Thumbnail
                </label>
                <input
                  type="url"
                  value={newMovie.thumbnail_url}
                  onChange={(e) =>
                    setNewMovie({ ...newMovie, thumbnail_url: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="https://exemplo.com/imagem.jpg"
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  URL do Vídeo
                </label>
                <input
                  type="url"
                  value={newMovie.video_url}
                  onChange={(e) =>
                    setNewMovie({ ...newMovie, video_url: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="https://exemplo.com/video.mp4"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    Duração (minutos)
                  </label>
                  <input
                    type="number"
                    value={newMovie.duration}
                    onChange={(e) =>
                      setNewMovie({ ...newMovie, duration: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="120"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    Gênero
                  </label>
                  <input
                    type="text"
                    value={newMovie.genre}
                    onChange={(e) =>
                      setNewMovie({ ...newMovie, genre: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Ação, Drama, etc."
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    Ano de Lançamento
                  </label>
                  <input
                    type="number"
                    value={newMovie.release_year}
                    onChange={(e) =>
                      setNewMovie({ ...newMovie, release_year: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="2024"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    Nota (0-10)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="10"
                    value={newMovie.rating}
                    onChange={(e) =>
                      setNewMovie({ ...newMovie, rating: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="8.5"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="featured"
                  checked={newMovie.is_featured}
                  onChange={(e) =>
                    setNewMovie({ ...newMovie, is_featured: e.target.checked })
                  }
                  className="w-5 h-5 rounded border-white/10 bg-white/5 text-purple-600 focus:ring-2 focus:ring-purple-500"
                />
                <label htmlFor="featured" className="text-gray-300 text-sm">
                  Marcar como destaque
                </label>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddMovie(false)}
                  className="flex-1 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg font-semibold transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg font-semibold transition-all"
                >
                  Adicionar Filme
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
