import { useState } from "react";
import "./App.css";

function App() {
  const [request, setRequest] = useState("");
  const [tripPlan, setTripPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  const planTrip = async () => {
    if (!request.trim()) return;

    try {
      setLoading(true);
      setTripPlan(null);

      const response = await fetch("http://localhost:5000/api/travel/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ request: request.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create trip plan");
      }

      setTripPlan(data.tripPlan);
    } catch (error) {
      console.error("Request failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") planTrip();
  };

  const quickTags = [
    "🏖️ Beach Getaway",
    "🏔️ Mountain Trek",
    "🌆 City Break",
    "🍜 Food Tour",
  ];

  return (
    <div className="app">
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-bg">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
        </div>

        <div className="hero-content">
          <div className="hero-badge">✈️ AI-Powered Travel Planning</div>

          <h1 className="hero-title">
            Where do you want
            <br />
            <span className="gradient-text">to go next?</span>
          </h1>

          <p className="hero-subtitle">
            Describe your dream trip — we'll handle everything else
          </p>

          <div className="search-box">
            <div className="search-input-wrap">
              <span className="search-icon">🌍</span>
              <input
                type="text"
                value={request}
                onChange={(e) => setRequest(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="e.g. 5 days in Goa with 2 friends, beach + food..."
                className="search-input"
              />
            </div>
            <button
              onClick={planTrip}
              disabled={loading || !request.trim()}
              className="search-btn"
            >
              {loading ? (
                <>
                  <span className="btn-spinner" />
                  Planning…
                </>
              ) : (
                "Plan My Trip ✨"
              )}
            </button>
          </div>

          <div className="hero-tags">
            {quickTags.map((tag) => (
              <button
                key={tag}
                className="tag-btn"
                onClick={() => setRequest(tag.slice(3))}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Loading ── */}
      {loading && <LoadingState />}

      {/* ── Results ── */}
      {tripPlan && !loading && (
        <main className="results">
          <div className="container">
            <TripResult tripPlan={tripPlan} />
          </div>
        </main>
      )}
    </div>
  );
}


/* ── Loading State ── */

function LoadingState() {
  const steps = [
    { icon: "🗺️", label: "Analyzing your request…" },
    { icon: "📍", label: "Finding best places…" },
    { icon: "🗓️", label: "Crafting your itinerary…" },
    { icon: "💰", label: "Calculating budget…" },
  ];

  return (
    <div className="loading-section">
      <div className="loading-card">
        <div className="loading-globe">🌐</div>
        <h3>Planning your perfect trip</h3>
        <div className="loading-steps">
          {steps.map((step, i) => (
            <div
              className="loading-step"
              key={i}
              style={{ animationDelay: `${i * 0.25}s` }}
            >
              <span>{step.icon}</span>
              <span>{step.label}</span>
            </div>
          ))}
        </div>
        <div className="loading-bar">
          <div className="loading-bar-fill" />
        </div>
      </div>
    </div>
  );
}


/* ── Trip Result ── */

function TripResult({ tripPlan }) {
  const { destination, duration, travelers, places, itinerary, budget, weather } =
    tripPlan;

  return (
    <div className="trip-result">

      {/* Banner */}
      <div className="trip-banner">
        <div className="trip-banner-content">
          <span className="trip-label">YOUR TRIP</span>
          <h2 className="trip-destination">🌴 {destination}</h2>
          <div className="trip-meta">
            <span className="trip-meta-tag">📅 {duration} Days</span>
            <span className="trip-meta-tag">👥 {travelers} Travelers</span>
          </div>
        </div>
        <div className="trip-budget-badge">
          <span>Estimated Budget</span>
          <strong>₹{budget.total.toLocaleString()}</strong>
        </div>
      </div>

      {/* Budget + Weather */}
      <div className="info-grid">
        <div className="card">
          <h3 className="card-title">💰 Budget Breakdown</h3>
          <div className="budget-list">
            <BudgetItem icon="✈️" title="Travel"     value={budget.travel}     total={budget.total} color="#6366f1" />
            <BudgetItem icon="🏨" title="Hotel"      value={budget.hotel}      total={budget.total} color="#f59e0b" />
            <BudgetItem icon="🍽️" title="Food"       value={budget.food}       total={budget.total} color="#10b981" />
            <BudgetItem icon="🎯" title="Activities" value={budget.activities} total={budget.total} color="#f43f5e" />
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">🌤️ Current Weather</h3>
          <div className="weather-grid">
            <WeatherStat icon="🌡️" label="Temperature" value={`${weather.temperature}°C`} />
            <WeatherStat icon="🤔" label="Feels Like"  value={`${weather.feelsLike}°C`}   />
            <WeatherStat icon="💧" label="Humidity"    value={`${weather.humidity}%`}      />
            <WeatherStat icon="💨" label="Wind Speed"  value={`${weather.windSpeed} km/h`} />
          </div>
        </div>
      </div>

      {/* Itinerary */}
      <div className="card">
        <h3 className="card-title">🗓️ Day-by-Day Itinerary</h3>
        <div className="timeline">
          {itinerary.map((day, idx) => (
            <div
              className="timeline-item"
              key={day.day}
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="timeline-day">
                <span>Day</span>
                <strong>{day.day}</strong>
              </div>

              <div className="timeline-connector">
                <div className="timeline-dot" />
                {idx < itinerary.length - 1 && <div className="timeline-line" />}
              </div>

              <div className="timeline-content">
                <h4>{day.title}</h4>
                <div className="timeline-places">
                  {day.places.map((place) => (
                    <span key={place.name} className="place-chip">
                      📍 {place.name}
                    </span>
                  ))}
                </div>
                <div className="timeline-activities">
                  {day.activities.map((activity) => (
                    <span key={activity} className="activity-chip">
                      • {activity}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Must-Visit Places */}
      <div className="card">
        <h3 className="card-title">📍 Must-Visit Places</h3>
        <div className="places-grid">
          {places.map((place, index) => (
            <div className="place-card" key={place.id}>
              <div className="place-rank">{index + 1}</div>
              <strong>{place.name}</strong>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}


/* ── Budget Item ── */

function BudgetItem({ icon, title, value, total, color }) {
  const pct = Math.round((value / total) * 100);
  return (
    <div className="budget-row">
      <div className="budget-row-label">
        <span>{icon} {title}</span>
        <strong>₹{value.toLocaleString()}</strong>
      </div>
      <div className="budget-bar-track">
        <div
          className="budget-bar-fill"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
    </div>
  );
}


/* ── Weather Stat ── */

function WeatherStat({ icon, label, value }) {
  return (
    <div className="weather-stat">
      <span className="weather-icon">{icon}</span>
      <div>
        <span className="weather-label">{label}</span>
        <strong className="weather-value">{value}</strong>
      </div>
    </div>
  );
}

export default App;
