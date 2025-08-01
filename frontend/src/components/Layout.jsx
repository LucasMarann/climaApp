import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home as HomeIcon,
  UserPlus,
  Cloud,
  MapPin as MapPinIcon,
} from "lucide-react";
import styles from "../PagesStyles/Layout.module.css";

const navItems = [
  { path: "/", icon: HomeIcon, label: "Início" },
  { path: "/cadastro", icon: UserPlus, label: "Cadastro" },
  { path: "/clima", icon: Cloud, label: "Clima" },
];

export default function Layout({ children }) {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logo}>
            <MapPinIcon className={styles.logoIcon} />
            <h1 className={styles.logoText}>Mapa Clima</h1>
          </div>
        </div>
      </header>

      <div className={styles.body}>
        <nav className={styles.sidebar}>
          <ul className={styles.navList}>
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`${styles.navLink} ${
                      isActive(item.path)
                        ? styles.navLinkActive
                        : styles.navLinkInactive
                    }`}
                  >
                    <Icon className={styles.navIcon} />
                    <span className={styles.navLabel}>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <main className={styles.main}>{children}</main>
      </div>
    </div>
  );
}
