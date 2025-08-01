import React from "react";
import { Cloud, Droplets, Thermometer, AlertCircle } from "lucide-react";
import styles from "../PagesStyles/WeatherCard.module.css";

export default function WeatherCard({ weather }) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.city}>{weather.city}</h2>
          <p className={styles.description}>{weather.description}</p>
        </div>
        <div className={styles.currentTemp}>{weather.temperature}°C</div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statItem}>
          <Thermometer className={styles.statIcon} />
          <div>
            <p className={styles.statLabel}>Temperatura</p>
            <p className={styles.statValue}>{weather.temperature}°C</p>
          </div>
        </div>
        <div className={styles.statItem}>
          <Droplets className={styles.statIcon} />
          <div>
            <p className={styles.statLabel}>Umidade</p>
            <p className={styles.statValue}>{weather.humidity}%</p>
          </div>
        </div>
      </div>

      <div className={styles.forecastSection}>
        <div className={styles.forecastHeader}>
          <Cloud className={styles.forecastIcon} />
          <h3 className={styles.forecastTitle}>Previsão</h3>
        </div>
        <p className={styles.forecastText}>{weather.forecast}</p>
      </div>

      {weather.alerts.length > 0 && (
        <div className={styles.alertsBox}>
          <div className={styles.alertsHeader}>
            <AlertCircle className={styles.alertsIcon} />
            <h3 className={styles.alertsTitle}>Alertas Meteorológicos</h3>
          </div>
          <ul className={styles.alertsList}>
            {weather.alerts.map((alert, i) => (
              <li key={i} className={styles.alertItem}>
                • {alert}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
