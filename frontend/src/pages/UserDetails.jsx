import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Edit,
  Trash2,
} from "lucide-react";
import api from "../services/api";
import styles from "../PagesStyles/UserDetails.module.css";

export default function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchUser() {
      setLoading(true);
      setError("");
      try {
        const response = await api.get(`/users/${id}`);
        setUser(response.data);
      } catch (err) {
        console.error(err);
        setError("Erro ao carregar usuário");
      } finally {
        setLoading(false);
      }
    }
    if (id) fetchUser();
  }, [id]);

  const handleDelete = async () => {
    if (
      window.confirm(
        "Tem certeza que deseja excluir este usuário? Esta ação não pode ser desfeita."
      )
    ) {
      try {
        await api.delete(`/users/${id}`);
        navigate("/", { state: { message: "Usuário excluído com sucesso!" } });
      } catch (err) {
        console.error(err);
        setError("Erro ao excluir usuário");
      }
    }
  };

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString("pt-BR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  if (loading) return <p className={styles.loading}>Carregando usuário…</p>;
  if (error) return <p className={styles.error}>{error}</p>;
  if (!user)
    return (
      <div className={styles.wrapper}>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>👤</div>
          <h2 className={styles.emptyTitle}>Usuário não encontrado</h2>
          <p className={styles.emptyDesc}>
            O usuário que você está procurando não existe ou foi removido.
          </p>
          <Link to="/" className={styles.backLink}>
            <ArrowLeft className={styles.backIcon} />
            <span>Voltar à Lista</span>
          </Link>
        </div>
      </div>
    );

  return (
    <div className={styles.wrapper}>
      <section className={styles.headerCard}>
        <div className={styles.headerRow}>
          <button onClick={() => navigate("/")} className={styles.backBtn}>
            <ArrowLeft className={styles.backIcon} />
            <span>Voltar</span>
          </button>
          <h1 className={styles.pageTitle}>Detalhes do Usuário</h1>
        </div>
        <p className={styles.pageSubtitle}>
          Informações completas do usuário selecionado.
        </p>
      </section>

      <div className={styles.mainGrid}>
        <div className={styles.infoCard}>
          <div className={styles.infoHeader}>
            <div className={styles.avatarSection}>
              <User className={styles.avatarIcon} />
              <div>
                <h2 className={styles.userName}>{user.name}</h2>
                <p className={styles.userRole}>Usuário do Sistema</p>
              </div>
            </div>
          </div>

          <div className={styles.detailsSection}>
            <div className={styles.detailRow}>
              <Mail className={styles.detailIcon} />
              <div>
                <p className={styles.detailLabel}>Email</p>
                <p className={styles.detailValue}>{user.email}</p>
              </div>
            </div>
            <div className={styles.detailRow}>
              <Phone className={styles.detailIcon} />
              <div>
                <p className={styles.detailLabel}>Telefone</p>
                <p className={styles.detailValue}>{user.phone}</p>
              </div>
            </div>
            <div className={styles.detailRow}>
              <MapPin className={styles.detailIcon} />
              <div>
                <p className={styles.detailLabel}>Cidade</p>
                <p className={styles.detailValue}>{user.city}</p>
              </div>
            </div>
            <div className={styles.detailRow}>
              <Calendar className={styles.detailIcon} />
              <div>
                <p className={styles.detailLabel}>Cadastrado em</p>
                <p className={styles.detailValue}>
                  {formatDate(user.createdAt)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.actionsColumn}>
          <div className={styles.actionsCard}>
            <h3 className={styles.actionsTitle}>Ações</h3>
            <button className={styles.editBtn}>
              <Edit className={styles.actionIcon} />
              <span>Editar Usuário</span>
            </button>
            <button onClick={handleDelete} className={styles.deleteBtn}>
              <Trash2 className={styles.actionIcon} />
              <span>Excluir Usuário</span>
            </button>
          </div>

          <div className={styles.statsCard}>
            <h3 className={styles.statsTitle}>Estatísticas</h3>
            <div className={styles.statsList}>
              <div className={styles.statItem}>
                <span>ID do Usuário:</span>
                <span className={styles.statValue}>#{user.id}</span>
              </div>
              <div className={styles.statItem}>
                <span>Status:</span>
                <span className={styles.statBadge}>Ativo</span>
              </div>
              <div className={styles.statItem}>
                <span>Tipo:</span>
                <span>Usuário Padrão</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
