import React, { useState } from "react";
import { Cloud, Search, Loader as LoaderIcon } from "lucide-react";
import api from "../services/api";
import { cidades } from "../data/cidadesList";
import WeatherCard from "../components/WeatherCard";
import TemperatureChart from "../components/TemperatureChart";
import WeatherMap from "../components/WeatherMap";
import styles from "../PagesStyles/Weather.module.css";

export default function Weather() {
  const [selecCidade, setselecCidade] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCitySelect = async (cityName) => {
    setselecCidade(cityName);
    if (!cityName) {
      setWeatherData(null);
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await api.get(
        `/weather/${encodeURIComponent(cityName)}`
      );
      setWeatherData(response.data);
    } catch (err) {
      console.error("Weather API error:", err);
      setError("Erro ao carregar dados meteorológicos. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.headerCard}>
        <div className={styles.headerContent}>
          <div className={styles.headerIconWrap}>
            <Cloud className={styles.headerIcon} />
          </div>
          <div>
            <h1 className={styles.headerTitle}>Clima das Cidades</h1>
            <p className={styles.headerSubtitle}>
              Consulte informações meteorológicas detalhadas das principais
              cidades do Brasil.
            </p>
          </div>
        </div>
      </div>

      <div className={styles.infoCardsGrid}>
        <div className={styles.infoCardBlue}>
          <div className={styles.infoCardContent}>
            <Cloud className={styles.infoCardIcon} />
            <div>
              <h3 className={styles.infoCardTitle}>Previsão do Tempo</h3>
              <p className={styles.infoCardDesc}>
                Dados atualizados em tempo real
              </p>
            </div>
          </div>
        </div>

        <div className={styles.infoCardGreen}>
          <div className={styles.infoCardContent}>
            <div className={styles.infoEmoji}>📊</div>
            <div>
              <h3 className={styles.infoCardTitle}>Gráficos Interativos</h3>
              <p className={styles.infoCardDesc}>
                Visualize a variação de temperatura
              </p>
            </div>
          </div>
        </div>

        <div className={styles.infoCardOrange}>
          <div className={styles.infoCardContent}>
            <div className={styles.infoEmoji}>🗺️</div>
            <div>
              <h3 className={styles.infoCardTitle}>Localização no Mapa</h3>
              <p className={styles.infoCardDesc}>
                Veja a cidade no mapa interativo
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.selectorCard}>
        <div className={styles.selectorContent}>
          <Search className={styles.selectorIcon} />
          <select
            value={selecCidade}
            onChange={(e) => handleCitySelect(e.target.value)}
            className={styles.selector}
          >
            <option value="">Selecione uma cidade brasileira</option>
            {cidades.map((cidade) => (
              <option key={`${cidade.nome}-${cidade.uf}`} value={cidade.nome}>
                {cidade.nome} – {cidade.uf}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading && (
        <div className={styles.loadingState}>
          <LoaderIcon className={styles.loadingIcon} />
          <h3 className={styles.loadingTitle}>
            Carregando dados meteorológicos...
          </h3>
          <p className={styles.loadingSubtitle}>
            Aguarde enquanto buscamos as informações mais atuais.
          </p>
        </div>
      )}

      {error && (
        <div className={styles.errorState}>
          <div className={styles.errorContent}>
            <div className={styles.errorIcon}>⚠️</div>
            <div>
              <h3 className={styles.errorTitle}>Erro ao carregar dados</h3>
              <p className={styles.errorText}>{error}</p>
            </div>
          </div>
        </div>
      )}

      {weatherData && !loading && (
        <div className={styles.grid2Col}>
          <div className={styles.dataColumn}>
            <WeatherCard weather={weatherData} />
            <WeatherMap
              coordinates={weatherData.coordinates}
              cityName={weatherData.city}
              temperature={weatherData.temperature}
            />
          </div>
          <div className={styles.dataColumn}>
            <TemperatureChart weather={weatherData} />
          </div>
        </div>
      )}

      {!weatherData && !loading && !error && (
        <div className={styles.noSelectionState}>
          <div className={styles.noSelectIcon}>🌤️</div>
          <h3 className={styles.noSelectTitle}>Selecione uma cidade</h3>
          <p className={styles.noSelectSubtitle}>
            Escolha uma cidade brasileira acima para visualizar as informações
            meteorológicas detalhadas.
          </p>
        </div>
      )}
    </div>
  );
}
