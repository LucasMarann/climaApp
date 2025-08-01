// src/pages/Home.jsx
import React, { useState, useEffect, useMemo } from "react";
import { Search, Filter } from "lucide-react";
import UserCard from "../components/UserCard";
import styles from "../PagesStyles/Home.module.css";
import api from "../services/api";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");

  useEffect(() => {
    async function fetchUsers() {
      setLoading(true);
      setError("");
      try {
        const params = {};
        if (searchTerm) {
          if (filterType === "name") params.name = searchTerm;
          else if (filterType === "email") params.email = searchTerm;
          else {
            params.name = searchTerm;
            params.email = searchTerm;
          }
        }
        const response = await api.get("/users", { params });
        setUsers(response.data);
      } catch (err) {
        console.error(err);
        setError("Falha ao buscar usuários");
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, [searchTerm, filterType]);

  const filteredUsers = useMemo(() => {
    if (!searchTerm) return users;
    const lower = searchTerm.toLowerCase();
    return users.filter((user) => {
      if (filterType === "name") return user.name.toLowerCase().includes(lower);
      if (filterType === "email")
        return user.email.toLowerCase().includes(lower);
      return (
        user.name.toLowerCase().includes(lower) ||
        user.email.toLowerCase().includes(lower)
      );
    });
  }, [users, searchTerm, filterType]);

  if (loading) return <p className={styles.loading}>Carregando usuários…</p>;
  if (error) return <p className={styles.error}>{error}</p>;

  return (
    <div className={styles.wrapper}>
      <section className={styles.headerCard}>
        <h1 className={styles.title}>Lista de Usuários</h1>
        <p className={styles.subtitle}>
          Gerencie e visualize todos os usuários cadastrados no sistema.
        </p>
      </section>

      <section className={styles.filterCard}>
        <div className={styles.filterRow}>
          <div className={styles.searchBox}>
            <Search className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Buscar usuários..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={styles.input}
            />
          </div>
          <div className={styles.selectBox}>
            <Filter className={styles.filterIcon} />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className={styles.select}
            >
              <option value="all">Todos os campos</option>
              <option value="name">Apenas nome</option>
              <option value="email">Apenas email</option>
            </select>
          </div>
        </div>
      </section>

      <section className={styles.grid}>
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => <UserCard key={user.id} user={user} />)
        ) : (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>🔍</div>
            <h3 className={styles.emptyTitle}>Nenhum usuário encontrado</h3>
            <p className={styles.emptyDesc}>
              {searchTerm
                ? "Tente ajustar os termos da busca."
                : "Não há usuários cadastrados ainda."}
            </p>
          </div>
        )}
      </section>

      <section className={styles.statsCard}>
        <div className={styles.statsGrid}>
          <div>
            <div className={styles.statValue}>{users.length}</div>
            <div className={styles.statLabel}>Total de Usuários</div>
          </div>
          <div>
            <div className={styles.statValue}>{filteredUsers.length}</div>
            <div className={styles.statLabel}>Usuários Filtrados</div>
          </div>
          <div>
            <div className={styles.statValue}>
              {new Set(users.map((u) => u.city)).size}
            </div>
            <div className={styles.statLabel}>Cidades Diferentes</div>
          </div>
        </div>
      </section>
    </div>
  );
}
