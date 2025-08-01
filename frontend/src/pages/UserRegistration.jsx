import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserPlus, Save, ArrowLeft } from "lucide-react";
import { cidades } from "../data/cidadesList";
import api from "../services/api";
import styles from "../PagesStyles/UserRegistration.module.css";

export default function UserRegistration() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
  });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Nome é obrigatório";
    else if (formData.name.trim().length < 2)
      newErrors.name = "Nome deve ter pelo menos 2 caracteres";

    if (!formData.email.trim()) newErrors.email = "Email é obrigatório";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email inválido";

    if (!formData.phone.trim()) newErrors.phone = "Telefone é obrigatório";
    else if (!/^\(\d{2}\)\s\d{4,5}-\d{4}$/.test(formData.phone))
      newErrors.phone = "Formato: (11) 99999-9999";

    if (!formData.city) newErrors.city = "Cidade é obrigatória";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let val = value;
    if (name === "phone") {
      val = value
        .replace(/\D/g, "")
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{4,5})(\d{4})/, "$1-$2")
        .slice(0, 15);
    }
    setFormData((prev) => ({ ...prev, [name]: val }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await api.post("/users", formData);
      navigate("/", { state: { message: "Usuário cadastrado com sucesso!" } });
    } catch (err) {
      console.error(err);
      setError("Erro ao cadastrar usuário. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <section className={styles.headerCard}>
        <div className={styles.headerRow}>
          <div className={styles.headerInfo}>
            <UserPlus className={styles.headerIcon} />
            <div>
              <h1 className={styles.pageTitle}>Cadastro de Usuário</h1>
              <p className={styles.pageSubtitle}>
                Preencha os dados abaixo para cadastrar um novo usuário.
              </p>
            </div>
          </div>
          <button onClick={() => navigate("/")} className={styles.backBtn}>
            <ArrowLeft className={styles.backIcon} />
            <span>Voltar</span>
          </button>
        </div>
      </section>

      <section className={styles.formCard}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.fieldGrid}>
            <div>
              <label htmlFor="name" className={styles.label}>
                Nome Completo *
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleInputChange}
                className={`${styles.input} ${
                  errors.name ? styles.errorInput : ""
                }`}
                placeholder="Digite o nome completo"
              />
              {errors.name && <p className={styles.errorText}>{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className={styles.label}>
                Email *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`${styles.input} ${
                  errors.email ? styles.errorInput : ""
                }`}
                placeholder="Digite o email"
              />
              {errors.email && (
                <p className={styles.errorText}>{errors.email}</p>
              )}
            </div>
            <div>
              <label htmlFor="phone" className={styles.label}>
                Telefone *
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange}
                className={`${styles.input} ${
                  errors.phone ? styles.errorInput : ""
                }`}
                placeholder="(11) 99999-9999"
              />
              {errors.phone && (
                <p className={styles.errorText}>{errors.phone}</p>
              )}
            </div>
            <div>
              <label htmlFor="city" className={styles.label}>
                Cidade *
              </label>
              <select
                id="city"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                className={`${styles.input} ${
                  errors.city ? styles.errorInput : ""
                }`}
              >
                <option value="">Selecione uma cidade</option>
                {cidades.map((cidade) => (
                  <option
                    key={`${cidade.nome}-${cidade.uf}`}
                    value={cidade.nome}
                  >
                    {cidade.nome} – {cidade.uf}
                  </option>
                ))}
              </select>
              {errors.city && <p className={styles.errorText}>{errors.city}</p>}
            </div>
          </div>

          {error && <p className={styles.submitError}>{error}</p>}

          <div className={styles.actionsRow}>
            <button
              type="button"
              onClick={() => navigate("/")}
              className={styles.cancelBtn}
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={styles.submitBtn}
            >
              {isSubmitting ? (
                <>
                  <div className={styles.spinner}></div>
                  <span>Salvando...</span>
                </>
              ) : (
                <>
                  <Save className={styles.saveIcon} />
                  <span>Salvar Usuário</span>
                </>
              )}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
