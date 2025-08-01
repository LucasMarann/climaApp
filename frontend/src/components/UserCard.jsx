import React from "react";
import { Link } from "react-router-dom";
import { User, Mail, Phone, MapPin, Trash2 } from "lucide-react";
import styles from "../PagesStyles/UserCard.module.css";

export default function UserCard({ user, onDelete }) {
  const handleDelete = (e) => {
    e.preventDefault();
    if (window.confirm("Tem certeza que deseja excluir este usuário?")) {
      onDelete(user.id);
    }
  };

  const formatDate = (ds) => new Date(ds).toLocaleDateString("pt-BR");

  return (
    <div className={styles.card}>
      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles.avatarWrap}>
            <User className={styles.avatarIcon} />
          </div>
          <div>
            <h3 className={styles.name}>{user.name}</h3>
            <p className={styles.registered}>
              Cadastrado em {formatDate(user.createdAt)}
            </p>
          </div>
          <button className={styles.deleteBtn} onClick={handleDelete}>
            <Trash2 />
          </button>
        </div>

        <div className={styles.details}>
          <div className={styles.detailRow}>
            <Mail /> <span>{user.email}</span>
          </div>
          <div className={styles.detailRow}>
            <Phone /> <span>{user.phone}</span>
          </div>
          <div className={styles.detailRow}>
            <MapPin /> <span>{user.city}</span>
          </div>
        </div>

        <Link to={`/usuario/${user.id}`} className={styles.linkBtn}>
          Ver Detalhes
        </Link>
      </div>
    </div>
  );
}
