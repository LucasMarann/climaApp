import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import styles from "../PagesStyles/WeatherMap.module.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export default function WeatherMap({ coordinates, cityName, temperature }) {
  return (
    <div className={styles.mapCard}>
      <div className={styles.mapHeader}>
        <h3 className={styles.mapTitle}>Localização</h3>
      </div>
      <div className={styles.mapContainer}>
        <MapContainer
          center={coordinates}
          zoom={13}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={coordinates}>
            <Popup>
              <div className={styles.popup}>
                <strong>{cityName}</strong>
                <br />
                Temperatura: {temperature}°C
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}
