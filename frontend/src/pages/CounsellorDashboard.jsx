import nirbhaymindLogo from "../assets/nirbhaymind_logo.jpg";

import {
  Activity,
  Bell,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  ClipboardCheck,
  FileText,
  HeartPulse,
  Home,
  LogOut,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Sun,
  Search,
  Settings,
  ShieldAlert,
  TrendingUp,
  UserRound,
  Users,
  X,
} from "lucide-react";

import {
  ComposableMap,
  Geographies,
  Geography,
} from "react-simple-maps";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import "./CounsellorDashboard.css";


/* =====================================================
   INDIA MAP DATA
===================================================== */

const INDIA_STATES_GEO_URL =
  "https://raw.githubusercontent.com/india-in-data/india-states-2019/master/india_states.geojson";
/* =====================================================
   DISTRICT MAP DATA
   Dynamic according to counsellor's assigned state
===================================================== */

const DISTRICT_GEO_URL = "/maps/india-districts.geojson";
 

/* =====================================================
   DEMO DISTRICT COUNSELLOR DATA
===================================================== */

const demoCounsellorData = {
  district: "Kolkata",
  state: "West Bengal",

  total_registered_victims: 142,
  active_victims: 96,
  closed_cases: 46,

  high_risk_victims: 12,
  moderate_risk_victims: 18,
  low_risk_victims: 112,
  crisis_cases: 4,

  average_distress_score: 52,
  average_mood_score: 68,
  average_stress_score: 47,
  average_anxiety_score: 43,
  average_sleep_score: 64,

  improving_wellbeing: 38,
  declining_wellbeing: 21,
  stable_wellbeing: 83,

  new_registrations: 9,
  new_high_risk_cases: 3,
  resolved_cases: 14,

  counselling_required: 31,
  counselling_completed: 22,
  pending_counselling: 9,

  pending_followups: 13,
  overdue_followups: 5,

  legal_aid_required: 18,
  medical_support_required: 11,
  relocation_required: 6,
  protection_required: 9,

  high_threat_cases: 7,
  average_case_delay_days: 4,
  delayed_cases: 12,
  upcoming_hearings: 8,

  total_interventions: 48,
  pending_interventions: 14,
  completed_interventions: 34,

  total_alerts: 27,
  critical_alerts: 4,
  high_risk_alerts: 9,
  unresolved_alerts: 11,
  resolved_alerts: 16,
  new_alerts_today: 3,
  new_alerts_this_week: 8,

  last_updated: "24 Sep 2026",
};


/* =====================================================
   DISTRICT MENTAL WELL-BEING TREND
   FRONTEND DEMO DATA ONLY

   Later this can come from backend API.
===================================================== */

const demoDistrictWellbeingTrend = [
  {
    month: "Apr",
    wellbeing: 61,
  },

  {
    month: "May",
    wellbeing: 64,
  },

  {
    month: "Jun",
    wellbeing: 60,
  },

  {
    month: "Jul",
    wellbeing: 67,
  },

  {
    month: "Aug",
    wellbeing: 71,
  },

  {
    month: "Sep",
    wellbeing: 74,
  },
];

/* =====================================================
   DISTRICT-WISE RISK DATA
   FRONTEND DEMO DATA ONLY

   Later this will come from backend API.
===================================================== */

const demoDistrictServiceCoverage = {
  "Kolkata": 82,
  "Howrah": 67,
  "North 24 Parganas": 61,
  "South 24 Parganas": 54,
  "Hooghly": 73,
};

function getDistrictCoveragePercent(districtName) {
  const match = Object.entries(demoDistrictServiceCoverage).find(
    ([name]) => normalizeDistrictName(name) === normalizeDistrictName(districtName)
  );
  return match ? match[1] : null;
}

function getDistrictCoverageColor(percentage) {
  if (percentage === null) return "#EDE4DF";
  if (percentage >= 75) return "#7A2638";
  if (percentage >= 60) return "#D9825B";
  return "#E8C9A7";
}

const demoDistrictRiskData = {
  /* -------------------------------
     WEST BENGAL
  -------------------------------- */

  "Alipurduar": "Low Risk",

  "Bankura": "Moderate Risk",

  "Birbhum": "Moderate Risk",

  "Cooch Behar": "Low Risk",

  "Dakshin Dinajpur": "Low Risk",

  "Darjeeling": "Stable",

  "Hooghly": "Low Risk",

  "Howrah": "High Risk",

  "Jalpaiguri": "Moderate Risk",

  "Jhargram": "Stable",

  "Kalimpong": "Low Risk",

  "Kolkata": "High Risk",

  "Malda": "Moderate Risk",

  "Murshidabad": "High Risk",

  "Nadia": "Moderate Risk",

  "North 24 Parganas": "Moderate Risk",

  "South 24 Parganas": "Moderate Risk",

  "Paschim Bardhaman": "Low Risk",

  "Paschim Medinipur": "Low Risk",

  "Purba Bardhaman": "Low Risk",

  "Purba Medinipur": "Low Risk",

  "Purulia": "Stable",

  "Uttar Dinajpur": "Stable",


  /* -------------------------------
     ASSAM
  -------------------------------- */

  "Baksa": "Low Risk",

  "Bajali": "Stable",

  "Barpeta": "Moderate Risk",

  "Biswanath": "Low Risk",

  "Bongaigaon": "Moderate Risk",

  "Cachar": "High Risk",

  "Charaideo": "Low Risk",

  "Chirang": "Stable",

  "Darrang": "Low Risk",

  "Dhemaji": "Stable",

  "Dhubri": "Moderate Risk",

  "Dibrugarh": "Moderate Risk",

  "Dima Hasao": "High Risk",

  "Goalpara": "Moderate Risk",

  "Golaghat": "Low Risk",

  "Hailakandi": "Moderate Risk",

  "Hojai": "Low Risk",

  "Jorhat": "Low Risk",

  "Kamrup": "Moderate Risk",

  "Kamrup Metropolitan": "High Risk",

  "Karbi Anglong": "Low Risk",

  "Karimganj": "Moderate Risk",

  "Kokrajhar": "Low Risk",

  "Lakhimpur": "Low Risk",

  "Majuli": "Stable",

  "Morigaon": "Moderate Risk",

  "Nagaon": "Moderate Risk",

  "Nalbari": "Low Risk",

  "Sivasagar": "Low Risk",

  "Sonitpur": "Moderate Risk",

  "South Salmara-Mankachar": "Stable",

  "Tinsukia": "Moderate Risk",

  "Udalguri": "Low Risk",

  "West Karbi Anglong": "Stable",

  "Tamulpur": "Stable",
};
/* =====================================================
   INDIA STATE RISK DATA
   FRONTEND DEMO DATA ONLY

   NOTE:
   The map is intentionally nationwide and remains
   STATE-wise even though the logged-in counsellor
   is assigned to one DISTRICT.
===================================================== */

const demoStateRiskData = {
  "Andhra Pradesh": {
    high: 18,
    moderate: 32,
    low: 95,
  },

  "Arunachal Pradesh": {
    high: 5,
    moderate: 10,
    low: 35,
  },

  Assam: {
    high: 21,
    moderate: 38,
    low: 82,
  },

  Bihar: {
    high: 31,
    moderate: 52,
    low: 108,
  },

  Chhattisgarh: {
    high: 15,
    moderate: 29,
    low: 71,
  },

  Goa: {
    high: 4,
    moderate: 9,
    low: 28,
  },

  Gujarat: {
    high: 17,
    moderate: 35,
    low: 110,
  },

  Haryana: {
    high: 19,
    moderate: 31,
    low: 76,
  },

  "Himachal Pradesh": {
    high: 7,
    moderate: 15,
    low: 42,
  },

  Jharkhand: {
    high: 23,
    moderate: 41,
    low: 69,
  },

  Karnataka: {
    high: 20,
    moderate: 44,
    low: 126,
  },

  Kerala: {
    high: 11,
    moderate: 29,
    low: 118,
  },

  "Madhya Pradesh": {
    high: 27,
    moderate: 48,
    low: 102,
  },

  Maharashtra: {
    high: 34,
    moderate: 61,
    low: 165,
  },

  Manipur: {
    high: 8,
    moderate: 13,
    low: 31,
  },

  Meghalaya: {
    high: 6,
    moderate: 12,
    low: 29,
  },

  Mizoram: {
    high: 4,
    moderate: 8,
    low: 24,
  },

  Nagaland: {
    high: 5,
    moderate: 9,
    low: 27,
  },

  Odisha: {
    high: 25,
    moderate: 43,
    low: 97,
  },

  Punjab: {
    high: 16,
    moderate: 29,
    low: 72,
  },

  Rajasthan: {
    high: 29,
    moderate: 51,
    low: 115,
  },

  Sikkim: {
    high: 3,
    moderate: 7,
    low: 20,
  },

  "Tamil Nadu": {
    high: 24,
    moderate: 47,
    low: 132,
  },

  Telangana: {
    high: 18,
    moderate: 36,
    low: 94,
  },

  Tripura: {
    high: 9,
    moderate: 15,
    low: 37,
  },

  "Uttar Pradesh": {
    high: 42,
    moderate: 75,
    low: 180,
  },

  Uttarakhand: {
    high: 8,
    moderate: 17,
    low: 49,
  },

  "West Bengal": {
    high: 12,
    moderate: 18,
    low: 112,
  },

  /* -------------------------------
     UNION TERRITORIES
  -------------------------------- */

  Delhi: {
    high: 12,
    moderate: 24,
    low: 64,
  },

  "Jammu and Kashmir": {
    high: 14,
    moderate: 25,
    low: 58,
  },

  Ladakh: {
    high: 3,
    moderate: 6,
    low: 18,
  },

  Puducherry: {
    high: 4,
    moderate: 8,
    low: 25,
  },

  Chandigarh: {
    high: 3,
    moderate: 7,
    low: 21,
  },

  "Dadra and Nagar Haveli and Daman and Diu": {
    high: 2,
    moderate: 5,
    low: 18,
  },

  "Andaman and Nicobar Islands": {
    high: 2,
    moderate: 4,
    low: 15,
  },

  Lakshadweep: {
    high: 1,
    moderate: 3,
    low: 10,
  },
};

const stateRiskLayers = [
  { key: "high", label: "High Risk", color: "#7A2638" },
  { key: "moderate", label: "Moderate Risk", color: "#D9825B" },
  { key: "low", label: "Low Risk", color: "#C9A6A0" },
];


/* =====================================================
   STATE NAME NORMALIZATION
===================================================== */

function normalizeStateName(stateName) {
  if (!stateName) {
    return "";
  }

  const normalizedName = stateName
    .trim()
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/\s*\((?:ut|nct)\)\s*$/i, "")
    .replace(/^nct of\s+/, "")
    .replace(/\s+/g, " ");

  if (/^andaman and nicobar islands?$/.test(normalizedName)) {
    return "andaman and nicobar islands";
  }

  if (
    normalizedName === "dadara and nagar havelli" ||
    normalizedName === "daman and diu" ||
    normalizedName === "dadra and nagar haveli"
  ) {
    return "dadra and nagar haveli and daman and diu";
  }

  return normalizedName;
}

function getStateData(stateName, stateRiskData) {
  const normalizedName = normalizeStateName(stateName);
  const matchingEntries = Object.entries(stateRiskData).filter(
    ([name]) => normalizeStateName(name) === normalizedName
  );

  if (matchingEntries.length === 0) {
    return null;
  }

  const totals = matchingEntries.reduce(
    (sum, [, stateData]) => ({
      high: sum.high + stateData.high,
      moderate: sum.moderate + stateData.moderate,
      low: sum.low + stateData.low,
      registered: sum.registered + (stateData.registered ?? 0),
    }),
    { high: 0, moderate: 0, low: 0, registered: 0 }
  );
  const hasRegisteredCount = matchingEntries.some(
    ([, stateData]) => stateData.registered != null
  );

  return hasRegisteredCount
    ? totals
    : { high: totals.high, moderate: totals.moderate, low: totals.low };
}

function getStateRiskPercentages(stateData, total) {
  if (total <= 0) {
    return { high: null, moderate: null, low: null };
  }
  return {
    high: (stateData.high / total) * 100,
    moderate: (stateData.moderate / total) * 100,
    low: (stateData.low / total) * 100,
  };
}

/* =====================================================
   STATE RISK CALCULATION
===================================================== */

function getStateRisk(stateName, stateRiskData) {
  const stateData =
    getStateData(stateName, stateRiskData);

  if (!stateData) {
    return {
      level: "No Data",
      percentage: 0,
      total: 0,
      high: 0,
      moderate: 0,
      low: 0,
      shares: { high: null, moderate: null, low: null },
    };
  }

  const total =
    stateData.registered ??
    stateData.high +
    stateData.moderate +
    stateData.low;

  if (total === 0) {
    return {
      level: "No Data",
      percentage: 0,
      total: 0,
      high: 0,
      moderate: 0,
      low: 0,
      shares: { high: null, moderate: null, low: null },
    };
  }

  return {
    total,
    high:
      stateData.high,
    moderate:
      stateData.moderate,
    low:
      stateData.low,
    shares: getStateRiskPercentages(stateData, total),
  };
}


function getStateShareColor(share, riskColor) {
  if (share === null) return "#F1E7E3";

  const start = [249, 246, 239];
  const end = riskColor.match(/\w\w/g).map((channel) => parseInt(channel, 16));
  const intensity = Math.max(0, Math.min(1, share / 100));
  const color = start.map((channel, index) =>
    Math.round(channel + (end[index] - channel) * intensity)
  );
  return `#${color.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

/* =====================================================
   DISTRICT NAME NORMALIZATION
===================================================== */

function normalizeDistrictName(name) {
  if (!name) {
    return "";
  }

  const normalizedName = name
    .trim()
    .toLowerCase()
    .replace(/[–—]/g, "-")
    .replace(/\s+/g, " ");

  if (
    normalizedName === "anantapuramu" ||
    normalizedName === "ananthapuramu"
  ) {
    return "anantapur";
  }

  return normalizedName;
}

function getDistrictFeatureName(properties = {}) {
  return (
    properties.district ||
    properties.DISTRICT ||
    properties.District ||
    properties.dtname ||
    properties.DT_NAME ||
    properties.district_name ||
    properties.district_n ||
    properties.NAME_2 ||
    properties.NAME ||
    properties.name ||
    ""
  );
}


/* =====================================================
   DISTRICT RISK LOOKUP
===================================================== */

function getDistrictRisk(
  districtName,
  state,
  districtRiskData
) {
  const normalizedName =
    normalizeDistrictName(districtName);

  if (districtRiskData) {
    const matchingDistrict = districtRiskData.find(
      (entry) =>
        normalizeStateName(entry.state) ===
          normalizeStateName(state) &&
        normalizeDistrictName(entry.district) ===
          normalizedName
    );

    if (!matchingDistrict) {
      return "No Data";
    }

    const total =
      matchingDistrict.registered ||
      matchingDistrict.high +
        matchingDistrict.moderate +
        matchingDistrict.low;
    if (total <= 0) {
      return "No Data";
    }

    const highestCount = Math.max(
      matchingDistrict.high,
      matchingDistrict.moderate,
      matchingDistrict.low
    );
    if (matchingDistrict.high === highestCount) return "High Risk";
    if (matchingDistrict.moderate === highestCount) return "Moderate Risk";
    return "Low Risk";
  }

  const matchingEntry =
    Object.entries(
      demoDistrictRiskData
    ).find(
      ([name]) =>
        normalizeDistrictName(name) ===
        normalizedName
    );

  return matchingEntry
    ? matchingEntry[1]
    : "No Data";
}


/* =====================================================
   DISTRICT RISK COLOURS
===================================================== */

function getDistrictRiskColor(riskLevel) {
  switch (riskLevel) {
    case "High Risk":
      return "#7A2638";

    case "Moderate Risk":
      return "#D99A73";

    case "Low Risk":
      return "#C9A0A7";

    case "Stable":
      return "#9DAA96";

    default:
      return "#EDE4DF";
  }
}

function getDistrictProjectionConfig(features, width, height) {
  const bounds = {
    minLongitude: Infinity,
    maxLongitude: -Infinity,
    minMercatorLatitude: Infinity,
    maxMercatorLatitude: -Infinity,
  };

  const collectCoordinates = (coordinates) => {
    if (!Array.isArray(coordinates)) {
      return;
    }

    if (
      typeof coordinates[0] === "number" &&
      typeof coordinates[1] === "number"
    ) {
      const longitude = coordinates[0];
      const latitude = Math.max(-85, Math.min(85, coordinates[1]));
      const latitudeRadians = (latitude * Math.PI) / 180;
      const mercatorLatitude = Math.log(
        Math.tan(Math.PI / 4 + latitudeRadians / 2)
      );

      bounds.minLongitude = Math.min(bounds.minLongitude, longitude);
      bounds.maxLongitude = Math.max(bounds.maxLongitude, longitude);
      bounds.minMercatorLatitude = Math.min(
        bounds.minMercatorLatitude,
        mercatorLatitude
      );
      bounds.maxMercatorLatitude = Math.max(
        bounds.maxMercatorLatitude,
        mercatorLatitude
      );
      return;
    }

    coordinates.forEach(collectCoordinates);
  };

  features.forEach((feature) => {
    collectCoordinates(feature.geometry?.coordinates);
  });

  const longitudeSpan =
    ((bounds.maxLongitude - bounds.minLongitude) * Math.PI) / 180;
  const latitudeSpan =
    bounds.maxMercatorLatitude - bounds.minMercatorLatitude;

  if (
    !Number.isFinite(longitudeSpan) ||
    !Number.isFinite(latitudeSpan) ||
    longitudeSpan <= 0 ||
    latitudeSpan <= 0
  ) {
    return {
      center: [82.5, 24.5],
      scale: 760,
    };
  }

  const centerMercatorLatitude =
    (bounds.minMercatorLatitude + bounds.maxMercatorLatitude) / 2;
  const centerLatitude =
    ((2 * Math.atan(Math.exp(centerMercatorLatitude)) - Math.PI / 2) *
      180) /
    Math.PI;

  return {
    center: [
      (bounds.minLongitude + bounds.maxLongitude) / 2,
      centerLatitude,
    ],
    scale: Math.min(
      (width - 48) / longitudeSpan,
      (height - 48) / latitudeSpan
    ),
  };
}

/* =====================================================
   DEMO SEARCH DATA
===================================================== */

const demoSearchItems = [
  {
    id: "V1001",
    type: "Victim",
    title: "Critical distress alert",
    subtitle:
      "Significant increase in distress indicators",
    section: "alerts",
    risk: "Critical",
  },

  {
    id: "C1001",
    type: "Case",
    title: "High-risk case detected",
    subtitle:
      "Requires counsellor review",
    section: "alerts",
    risk: "High Risk",
  },

  {
    id: "V1002",
    type: "Victim",
    title: "Follow-up pending",
    subtitle:
      "No response for 3 consecutive days",
    section: "interventions",
    risk: "Moderate",
  },

  {
    id: "C1002",
    type: "Case",
    title: "Rapid wellbeing decline",
    subtitle:
      "Intervention review required",
    section: "interventions",
    risk: "Critical",
  },

  {
    id: "V1003",
    type: "Victim",
    title: "Counselling session pending",
    subtitle:
      "Follow-up counselling required",
    section: "interventions",
    risk: "Moderate",
  },

  {
    id: "C1003",
    type: "Case",
    title: "Legal aid requirement",
    subtitle:
      "Legal support identified for case",
    section: "cases",
    risk: "Support",
  },

  {
    id: "V1004",
    type: "Victim",
    title: "Protection requirement",
    subtitle:
      "Protection support required",
    section: "cases",
    risk: "High Risk",
  },
];


/* =====================================================
   DISTRICT WELL-BEING TREND CHART
===================================================== */

function WellbeingTrendChart({
  district,
  trend,
}) {
  const width = 620;
  const height = 250;

  const paddingLeft = 42;
  const paddingRight = 20;
  const paddingTop = 25;
  const paddingBottom = 40;

  const chartWidth =
    width -
    paddingLeft -
    paddingRight;

  const chartHeight =
    height -
    paddingTop -
    paddingBottom;

  const minScore = 0;
  const maxScore = 100;

  const safeTrend =
    Array.isArray(trend) &&
    trend.length > 0
      ? trend
      : [
          {
            month: "Current",
            wellbeing: 0,
          },
        ];

  const points =
    safeTrend.map(
      (item, index) => {
        const x =
          paddingLeft +
          (
            index /
            Math.max(
              safeTrend.length - 1,
              1
            )
          ) *
            chartWidth;

        const numericScore =
          Number(
            item.wellbeing
          ) || 0;

        const y =
          paddingTop +
          (
            (
              maxScore -
              numericScore
            ) /
            (
              maxScore -
              minScore
            )
          ) *
            chartHeight;

        return {
          ...item,
          wellbeing:
            numericScore,
          x,
          y,
        };
      }
    );

  const linePoints =
    points
      .map(
        (point) =>
          `${point.x},${point.y}`
      )
      .join(" ");

  const areaPoints = [
    `${paddingLeft},${
      paddingTop +
      chartHeight
    }`,

    ...points.map(
      (point) =>
        `${point.x},${point.y}`
    ),

    `${
      paddingLeft +
      chartWidth
    },${
      paddingTop +
      chartHeight
    }`,
  ].join(" ");

  const startingScore =
    points[0]?.wellbeing ?? 0;

  const latestScore =
    points[
      points.length - 1
    ]?.wellbeing ?? 0;

  const overallChange =
    latestScore -
    startingScore;

  return (
    <div className="district-wellbeing-chart">

      <div className="district-chart-header">

        <div>

          <h3>
            Mental Well-being Trend
          </h3>

          <p>
            District-level wellbeing trend for{" "}
            {district}
          </p>

        </div>

        <div className="district-chart-current">

          <span>
            Current
          </span>

          <strong>
            {latestScore}
          </strong>

        </div>

      </div>


      <div className="district-chart-container">

        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="district-wellbeing-svg"
          role="img"
          aria-label={`Mental well-being trend for ${district}`}
        >

          {[0, 25, 50, 75, 100].map(
            (score) => {

              const y =
                paddingTop +
                (
                  (
                    maxScore -
                    score
                  ) /
                  (
                    maxScore -
                    minScore
                  )
                ) *
                  chartHeight;

              return (
                <g
                  key={score}
                >

                  <line
                    x1={paddingLeft}
                    y1={y}
                    x2={
                      paddingLeft +
                      chartWidth
                    }
                    y2={y}
                    className="district-chart-grid-line"
                  />

                  <text
                    x={
                      paddingLeft -
                      10
                    }
                    y={y + 4}
                    textAnchor="end"
                    className="district-chart-axis-label"
                  >
                    {score}
                  </text>

                </g>
              );
            }
          )}


          <polygon
            points={areaPoints}
            className="district-chart-area"
          />


          <polyline
            points={linePoints}
            fill="none"
            className="district-chart-line"
          />


          {points.map(
            (point) => (

              <g
                key={point.month}
              >

                <circle
                  cx={point.x}
                  cy={point.y}
                  r="5"
                  className="district-chart-point"
                />

                <text
                  x={point.x}
                  y={
                    height -
                    12
                  }
                  textAnchor="middle"
                  className="district-chart-month"
                >
                  {point.month}
                </text>

              </g>

            )
          )}

        </svg>

      </div>


      <div className="district-trend-summary">

        <div className="trend-stat">

          <strong>
            {startingScore}
          </strong>

          <span>
          Starting score
          </span>

        </div>


        <div className="trend-stat">

          <strong>
            {latestScore}
          </strong>

          <span>
            Latest score
          </span>

        </div>


        <div className="trend-stat change">

          <strong>
            {overallChange > 0 ? "+" : ""}
            {overallChange}
            
          </strong>

          <span>
            Overall change
          </span>

        </div>

      </div>

    </div>
  );
}
/* =====================================================
   DISTRICT-WISE RISK OVERVIEW MAP
===================================================== */

function DistrictRiskOverview({
  district,
  state,
  onViewAll,
  districtRiskData,
}) {
  const [hoveredDistrict, setHoveredDistrict] =
    useState(null);
  const [districtMapLayer, setDistrictMapLayer] = useState("risk");
  const [districtGeoData, setDistrictGeoData] =
    useState(null);
  const [districtGeoError, setDistrictGeoError] =
    useState("");

  useEffect(() => {
    const controller = new AbortController();

    fetch(DISTRICT_GEO_URL, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            `District map request failed with status ${response.status}`
          );
        }
        return response.json();
      })
      .then((geoJson) => {
        if (
          geoJson.type !== "FeatureCollection" ||
          !Array.isArray(geoJson.features)
        ) {
          throw new Error("District map data has an invalid format");
        }
        setDistrictGeoData(geoJson);
      })
      .catch((error) => {
        if (error.name === "AbortError") {
          return;
        }
        console.error("Failed to load district map data:", error);
        setDistrictGeoError(error.message);
      });

    return () => controller.abort();
  }, []);

  const stateDistrictFeatures =
    districtGeoData?.features.filter(
      (feature) =>
        normalizeStateName(feature.properties?.st_nm || "") ===
          normalizeStateName(state) &&
        Boolean(getDistrictFeatureName(feature.properties))
    ) || [];
  const districtProjectionConfig =
    stateDistrictFeatures.length > 0
      ? getDistrictProjectionConfig(
          stateDistrictFeatures,
          650,
          390
        )
      : null;

  return (
    <section className="dashboard-card district-risk-card">


      {/* HEADER */}

      <div className="district-risk-header">

        <div>

          <span className="district-risk-eyebrow">
            DISTRICT SERVICE & RISK MONITORING
          </span>

          <h3>
            District Risk & Service Coverage Map
          </h3>

          <p>
            Explore district-level risk distribution and illustrative service coverage across {state}.
          </p>

        </div>


        <button
          type="button"
          className="district-risk-view-all"
          onClick={onViewAll}
        >
          View all
          <ChevronRight size={15} />
        </button>

      </div>


      {/* MAP + LEGEND */}

      <div className="district-risk-body">


        {/* MAP */}

        <div className="district-map-panel">

          <div className="district-map-location">

            <MapPin size={14} />

            <span>
              {state}
            </span>

          </div>


          <div className="district-map-compass">

            <span className="compass-line vertical" />

            <span className="compass-line horizontal" />

            <span className="compass-dot" />

          </div>


          {districtGeoError ? (
            <div
              className="district-map-unavailable"
              role="alert"
            >
              <MapPin size={22} />
              <strong>District map failed to load</strong>
              <span>{districtGeoError}</span>
            </div>
          ) : !districtGeoData ? (
            <div className="district-map-unavailable" role="status">
              <span>Loading district map…</span>
            </div>
          ) : stateDistrictFeatures.length === 0 ? (
            <div
              className="district-map-unavailable"
              role="alert"
            >
              <MapPin size={22} />
              <strong>No district map data for {state}</strong>
            </div>
          ) : (
            <ComposableMap
              projection="geoMercator"
              projectionConfig={districtProjectionConfig}
              width={650}
              height={390}
              className="district-risk-map"
              aria-label={`${state} district ${districtMapLayer === "coverage" ? "service coverage" : "risk"} map`}
            >
              <Geographies
                geography={{
                  type: "FeatureCollection",
                  features: stateDistrictFeatures,
                }}
              >
                {({ geographies }) =>
                  geographies.map(
                  (geo) => {

                    const properties =
                      geo.properties ||
                      {};


                    const districtName =
                      getDistrictFeatureName(properties);


                    const riskLevel =
                      getDistrictRisk(
                        districtName,
                        state,
                        districtRiskData
                      );


                    const coveragePercent = getDistrictCoveragePercent(districtName);
                    const fillColor = districtMapLayer === "coverage"
                      ? getDistrictCoverageColor(coveragePercent)
                      : getDistrictRiskColor(riskLevel);


                    const isAssignedDistrict =
                      normalizeDistrictName(
                        districtName
                      ) ===
                      normalizeDistrictName(
                        district
                      );


                    return (
                      <Geography
                        key={
                          geo.rsmKey
                        }

                        geography={
                          geo
                        }

                        title={districtMapLayer === "coverage"
                          ? `${districtName}: ${coveragePercent === null ? "No coverage data" : `${coveragePercent}% illustrative service coverage`}`
                          : `${districtName}: ${riskLevel}`}

                        data-risk-level={
                          riskLevel
                            .toLowerCase()
                            .replace(/\s+/g, "-")
                        }

                        className={
                          isAssignedDistrict
                            ? "district-map-shape assigned"
                            : "district-map-shape"
                        }

                        onMouseEnter={() =>
                          setHoveredDistrict(
                            districtName
                          )
                        }

                        onMouseLeave={() =>
                          setHoveredDistrict(
                            null
                          )
                        }

                        fill={fillColor}
                        stroke={
                          isAssignedDistrict
                            ? "#672333"
                            : "#FFF9F5"
                        }
                        strokeWidth={
                          isAssignedDistrict
                            ? 1.8
                            : 1
                        }

                        tabIndex={
                          -1
                        }

                      />
                    );
                  }
                  )
                }
              </Geographies>
            </ComposableMap>
          )}


          {/* HOVER LABEL */}

          {hoveredDistrict && (

            <div className="district-map-tooltip">

              <strong>
                {hoveredDistrict}
              </strong>

              <span>
                {districtMapLayer === "coverage"
                  ? (getDistrictCoveragePercent(hoveredDistrict) === null
                    ? "No coverage data"
                    : `${getDistrictCoveragePercent(hoveredDistrict)}% illustrative service coverage`)
                  : getDistrictRisk(hoveredDistrict, state, districtRiskData)}
              </span>

            </div>

          )}


          {/* ASSIGNED DISTRICT */}

          <div className="district-map-assigned">

            <span className="assigned-dot" />

            <span>
              Assigned district:
            </span>

            <strong>
              {district}
            </strong>

          </div>

        </div>


        {/* DIVIDER */}

        <div className="district-risk-divider" />


        {/* LEGEND */}

        <div className="district-risk-legend">
          <div className="district-risk-legend-title">
            <span>Map layer</span>
            <small>{state}</small>
          </div>

          <div className="district-map-layer-controls" role="group" aria-label="District map layer">
            <button type="button" className={districtMapLayer === "risk" ? "active" : ""} aria-pressed={districtMapLayer === "risk"} onClick={() => setDistrictMapLayer("risk")}>Risk levels</button>
            <button type="button" className={districtMapLayer === "coverage" ? "active" : ""} aria-pressed={districtMapLayer === "coverage"} onClick={() => setDistrictMapLayer("coverage")}>Service coverage</button>
          </div>

          {districtMapLayer === "coverage" ? (
            <>
              <DistrictRiskLegendItem label="High coverage (75%+)" color="#7A2638" count={stateDistrictFeatures.filter((feature) => (getDistrictCoveragePercent(getDistrictFeatureName(feature.properties)) ?? 0) >= 75).length} />
              <DistrictRiskLegendItem label="Medium coverage (60–74%)" color="#D9825B" count={stateDistrictFeatures.filter((feature) => { const value = getDistrictCoveragePercent(getDistrictFeatureName(feature.properties)); return value !== null && value >= 60 && value < 75; }).length} />
              <DistrictRiskLegendItem label="Lower coverage (<60%)" color="#E8C9A7" count={stateDistrictFeatures.filter((feature) => { const value = getDistrictCoveragePercent(getDistrictFeatureName(feature.properties)); return value !== null && value < 60; }).length} />
              <DistrictRiskLegendItem label="No coverage data" color="#EDE4DF" count={stateDistrictFeatures.filter((feature) => getDistrictCoveragePercent(getDistrictFeatureName(feature.properties)) === null).length} />
              <div className="district-risk-selected">
                <span>Selected district coverage</span>
                <strong>{district}</strong>
                <div>
                  <span className="district-selected-dot" style={{ background: getDistrictCoverageColor(getDistrictCoveragePercent(district)) }} />
                  {getDistrictCoveragePercent(district) === null ? "No coverage data" : `${getDistrictCoveragePercent(district)}% coverage`}
                </div>
              </div>
              <small className="operations-note">Coverage values are illustrative demo data, not verified service availability.</small>
            </>
          ) : (
            <>
              <DistrictRiskLegendItem label="High Risk" color="#7A2638" count={getDistrictRiskCount(state, "High Risk", stateDistrictFeatures, districtRiskData)} />
              <DistrictRiskLegendItem label="Medium Risk" color="#D99A73" count={getDistrictRiskCount(state, "Moderate Risk", stateDistrictFeatures, districtRiskData)} />
              <DistrictRiskLegendItem label="Low Risk" color="#C9A0A7" count={getDistrictRiskCount(state, "Low Risk", stateDistrictFeatures, districtRiskData)} />
              <DistrictRiskLegendItem label="No Data" color="#EDE4DF" count={getDistrictRiskCount(state, "No Data", stateDistrictFeatures, districtRiskData)} />
              <div className="district-risk-legend-divider" />
              <div className="district-risk-selected">
                <span>Your district</span>
                <strong>{district}</strong>
                <div>
                  <span className="district-selected-dot" style={{ background: getDistrictRiskColor(getDistrictRisk(district, state, districtRiskData)) }} />
                  {getDistrictRisk(district, state, districtRiskData)}
                </div>
              </div>
            </>
          )}
        </div>

      </div>

    </section>
  );
}


/* =====================================================
   DISTRICT RISK LEGEND ITEM
===================================================== */

function DistrictRiskLegendItem({
  label,
  color,
  count,
}) {

  return (
    <div className="district-risk-legend-item">

      <div className="district-risk-legend-label">

        <span
          className="district-risk-color-dot"
          style={{
            background: color,
          }}
        />

        <span>
          {label}
        </span>

      </div>


      <strong>
        {count}
      </strong>

    </div>
  );
}


/* =====================================================
   DISTRICT RISK COUNT
===================================================== */

function getDistrictRiskCount(
  state,
  riskLevel,
  features,
  districtRiskData
) {
  return features.filter((feature) => {
    const properties = feature.properties || {};
    const districtName = getDistrictFeatureName(properties);

    return (
      getDistrictRisk(
        districtName,
        state,
        districtRiskData
      ) === riskLevel
    );
  }).length;
}

/* =====================================================
   MAIN DASHBOARD
===================================================== */

function CounsellorDashboard({
  onLogout,
  data: dashboardData,
  profile,
  searchItems,
  stateRiskData: dashboardStateRiskData,
  districtRiskData,
  theme = "light",
  onToggleTheme,
}) {
  const [stateMapLayer, setStateMapLayer] = useState("high");
  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const [activeSection, setActiveSection] =
    useState("dashboard");

  const [notificationsOpen, setNotificationsOpen] =
    useState(false);

  const [profileOpen, setProfileOpen] =
    useState(false);

  const [searchQuery, setSearchQuery] =
    useState("");
  const [accountNotifications, setAccountNotifications] = useState(true);


  const data =
    dashboardData ||
    demoCounsellorData;
  const stateRiskData =
    dashboardStateRiskData ??
    demoStateRiskData;
  const activeStateRiskLayer =
    stateRiskLayers.find((layer) => layer.key === stateMapLayer) ??
    stateRiskLayers[0];


  /* =====================================================
     DISTRICT + STATE ASSIGNMENT

     Counsellor scope = DISTRICT
     Nationwide map scope = STATE
  ===================================================== */

  const assignedDistrict =
    profile?.district ||
    data.district ||
    "Kolkata";

  const assignedState =
    profile?.state ||
    data.state ||
    "West Bengal";


  const counsellorName =
    profile?.name ||
    data.counsellor_name ||
    data.counsellor_id ||
    "Counsellor";


  const searchableItems =
    searchItems ||
    demoSearchItems;


  /* =====================================================
     REFS
  ===================================================== */

  const profileRef =
    useRef(null);

  const notificationRef =
    useRef(null);

  const searchRef =
    useRef(null);


  /* =====================================================
     OUTSIDE CLICK + ESCAPE
  ===================================================== */

  useEffect(() => {
    const handleOutsideClick =
      (event) => {

        if (
          profileRef.current &&
          !profileRef.current.contains(
            event.target
          )
        ) {
          setProfileOpen(false);
        }

        if (
          notificationRef.current &&
          !notificationRef.current.contains(
            event.target
          )
        ) {
          setNotificationsOpen(false);
        }

        if (
          searchRef.current &&
          !searchRef.current.contains(
            event.target
          )
        ) {
          setSearchQuery("");
        }
      };


    const handleEscape =
      (event) => {

        if (
          event.key === "Escape"
        ) {
          setProfileOpen(false);
          setNotificationsOpen(false);
          setSearchQuery("");
        }
      };


    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );


    return () => {

      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );

    };

  }, []);


  /* =====================================================
     RISK CALCULATION
  ===================================================== */

  const riskTotal =
    data.high_risk_victims +
    data.moderate_risk_victims +
    data.low_risk_victims;


  const highRiskPercentage =
    riskTotal > 0
      ? Math.round(
          (
            data.high_risk_victims /
            riskTotal
          ) *
            100
        )
      : 0;


  /* =====================================================
     SEARCH
  ===================================================== */

  const filteredSearchResults =
    searchQuery.trim().length === 0
      ? []
      : searchableItems.filter(
          (item) =>
            `${item.id} ${item.type} ${item.title} ${item.subtitle}`
              .toLowerCase()
              .includes(
                searchQuery.toLowerCase()
              )
        );


  const handleSearchResultClick =
    (item) => {

      setActiveSection(
        item.section
      );

      setSearchQuery("");

      setSidebarOpen(false);

      setNotificationsOpen(false);

      setProfileOpen(false);

    };


  const clearSearch = () => {
    setSearchQuery("");
  };


  /* =====================================================
     NAVIGATION
  ===================================================== */

  const handleNavigation =
    (section) => {

      setActiveSection(section);

      setSidebarOpen(false);

      setNotificationsOpen(false);

      setProfileOpen(false);

      setSearchQuery("");

    };


  /* =====================================================
     LOGOUT
  ===================================================== */

  const handleLogout = () => {

    setProfileOpen(false);

    setNotificationsOpen(false);

    setSidebarOpen(false);

    setSearchQuery("");


    if (onLogout) {
      onLogout();
    }

  };


  /* =====================================================
     PROFILE
  ===================================================== */

  const toggleProfile = () => {

    setProfileOpen(
      (previous) =>
        !previous
    );

    setNotificationsOpen(false);

  };


  /* =====================================================
     NOTIFICATIONS
  ===================================================== */

  const toggleNotifications = () => {

    setNotificationsOpen(
      (previous) =>
        !previous
    );

    setProfileOpen(false);

  };


  return (
    <div className="counsellor-dashboard">


      {/* =================================================
          SIDEBAR
      ================================================= */}

      <aside
        className={`counsellor-sidebar ${
          sidebarOpen
            ? "open"
            : ""
        }`}
      >

        <div className="counsellor-brand">

          <div className="sidebar-brand">

            <div className="sidebar-logo-circle">

              <img
                src={nirbhaymindLogo}
                alt="NirbhayMind logo"
              />

            </div>

            <div className="sidebar-brand-text">

              <h2>
                NirbhayMind
              </h2>

            </div>

          </div>

        </div>


        <nav className="counsellor-nav">

          <button
            type="button"
            className={
              activeSection ===
              "dashboard"
                ? "active"
                : ""
            }
            onClick={() =>
              handleNavigation(
                "dashboard"
              )
            }
          >

            <Home size={19} />

            <span>
              Dashboard
            </span>

          </button>


          <button
            type="button"
            className={
              activeSection ===
              "cases"
                ? "active"
                : ""
            }
            onClick={() =>
              handleNavigation(
                "cases"
              )
            }
          >

            <Users size={19} />

            <span>
              Victims & Cases
            </span>

          </button>


          <button
            type="button"
            className={
              activeSection ===
              "alerts"
                ? "active"
                : ""
            }
            onClick={() =>
              handleNavigation(
                "alerts"
              )
            }
          >

            <ShieldAlert
              size={19}
            />

            <span>
              Risk Alerts
            </span>

            {data.unresolved_alerts >
              0 && (

              <span className="nav-badge">
                {data.unresolved_alerts}
              </span>

            )}

          </button>


          <button
            type="button"
            className={
              activeSection ===
              "interventions"
                ? "active"
                : ""
            }
            onClick={() =>
              handleNavigation(
                "interventions"
              )
            }
          >

            <ClipboardCheck
              size={19}
            />

            <span>
              Interventions
            </span>

          </button>


          <button
            type="button"
            className={
              activeSection ===
              "reports"
                ? "active"
                : ""
            }
            onClick={() =>
              handleNavigation(
                "reports"
              )
            }
          >

            <FileText size={19} />

            <span>
              Reports & Analytics
            </span>

          </button>

          <button
            type="button"
            className={activeSection === "profile" ? "active" : ""}
            onClick={() => handleNavigation("profile")}
          >
            <UserRound size={19} />
            <span>My Profile</span>
          </button>

          <button
            type="button"
            className={activeSection === "settings" ? "active" : ""}
            onClick={() => handleNavigation("settings")}
          >
            <Settings size={19} />
            <span>Account Settings</span>
          </button>

        </nav>


        <div className="sidebar-bottom">

          <div className="state-info">

            <span>
              Assigned District
            </span>

            <strong>
              {assignedDistrict}
            </strong>

            <small>
              {assignedState}
            </small>

          </div>


          <button
            type="button"
            className="sidebar-theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={theme === "dark"}
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
            <span className="sidebar-theme-state">{theme === "dark" ? "On" : "Off"}</span>
          </button>

          <button
            type="button"
            className="sidebar-logout"
            onClick={
              handleLogout
            }
          >

            <LogOut size={17} />

            <span>
              Logout
            </span>

          </button>

        </div>

      </aside>


      {/* =================================================
          MAIN
      ================================================= */}

      <main className="counsellor-main">


        {/* =================================================
            HEADER
        ================================================= */}

        <header className="counsellor-header">


          <button
            type="button"
            className="mobile-menu"
            onClick={() => {

              setSidebarOpen(
                (previous) =>
                  !previous
              );

              setNotificationsOpen(
                false
              );

              setProfileOpen(
                false
              );

            }}
            aria-label="Toggle menu"
          >

            {sidebarOpen ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}

          </button>


          {/* SEARCH */}

          <div
            className="header-search"
            ref={searchRef}
          >

            <Search
              size={18}
              className="header-search-icon"
            />


            <input
              type="text"
              value={searchQuery}
              placeholder="Search by Victim ID or Case ID..."
              onChange={(event) =>
                setSearchQuery(
                  event.target.value
                )
              }
              aria-label="Search cases or victims"
              autoComplete="off"
            />


            {searchQuery && (

              <button
                type="button"
                className="search-clear-button"
                onClick={
                  clearSearch
                }
                aria-label="Clear search"
              >

                <X size={15} />

              </button>

            )}


            {searchQuery.trim() && (

              <div className="search-results-panel">

                {filteredSearchResults.length >
                0 ? (

                  <>

                    <div className="search-results-heading">

                      <span>
                        Search results
                      </span>

                      <small>
                        {
                          filteredSearchResults.length
                        }{" "}
                        found
                      </small>

                    </div>


                    {filteredSearchResults.map(
                      (item) => (

                        <button
                          type="button"
                          key={item.id}
                          className="search-result-item"
                          onClick={() =>
                            handleSearchResultClick(
                              item
                            )
                          }
                        >

                          <div
                            className={`search-result-icon ${
                              item.risk ===
                              "Critical"
                                ? "critical"
                                : item.risk ===
                                  "High Risk"
                                ? "high"
                                : "normal"
                            }`}
                          >

                            {item.section ===
                            "alerts" ? (

                              <ShieldAlert
                                size={17}
                              />

                            ) : item.section ===
                              "interventions" ? (

                              <ClipboardCheck
                                size={17}
                              />

                            ) : (

                              <Users
                                size={17}
                              />

                            )}

                          </div>


                          <div className="search-result-content">

                            <div className="search-result-top">

                              <div className="search-result-id-block">

                                <strong>
                                  {item.id}
                                </strong>

                                <small>
                                  {item.type}
                                </small>

                              </div>


                              <span
                                className={`search-risk ${
                                  item.risk
                                    .toLowerCase()
                                    .replace(
                                      /\s+/g,
                                      "-"
                                    )
                                }`}
                              >
                                {item.risk}
                              </span>

                            </div>


                            <span className="search-result-title">
                              {item.title}
                            </span>


                            <span className="search-result-subtitle">
                              {item.subtitle}
                            </span>

                          </div>


                          <ChevronRight
                            size={16}
                            className="search-result-arrow"
                          />

                        </button>

                      )
                    )}

                  </>

                ) : (

                  <div className="search-empty-state">

                    <div className="search-empty-icon">

                      <Search size={20} />

                    </div>

                    <strong>
                      No matching cases found
                    </strong>

                    <span>
                      Try an ID such as V1001 or C1001.
                    </span>

                  </div>

                )}

              </div>

            )}

          </div>


          {/* HEADER RIGHT */}

          <div className="header-right">


            {/* NOTIFICATIONS */}

            <div
              className="notification-wrapper"
              ref={notificationRef}
            >

              <button
                type="button"
                className={`header-notification ${
                  notificationsOpen
                    ? "notification-active"
                    : ""
                }`}
                onClick={
                  toggleNotifications
                }
                aria-label={`Open notifications. ${data.new_alerts_today} new today`}
                aria-expanded={
                  notificationsOpen
                }
                aria-haspopup="dialog"
              >

                <Bell size={20} />

                {data.new_alerts_today >
                  0 && (

                  <span className="notification-dot">
                    {data.new_alerts_today}
                  </span>

                )}

              </button>


              {notificationsOpen && (

                <div
                  className="notification-panel"
                  role="dialog"
                  aria-label="Notifications"
                >

                  <div className="notification-panel-header">

                    <div>

                      <strong>
                        Notifications
                      </strong>

                      <small>
                        {data.new_alerts_today} new today
                      </small>

                    </div>


                    <button
                      type="button"
                      onClick={() =>
                        setNotificationsOpen(
                          false
                        )
                      }
                      aria-label="Close notifications"
                    >

                      <X size={17} />

                    </button>

                  </div>


                  <div className="notification-list">


                    <button
                      type="button"
                      className="notification-item critical"
                      onClick={() =>
                        handleSearchResultClick(
                          demoSearchItems[0]
                        )
                      }
                    >

                      <div className="notification-item-icon">

                        <ShieldAlert
                          size={17}
                        />

                      </div>

                      <div>

                        <strong>
                          Critical distress alert
                        </strong>

                        <p>
                          Victim V1001 shows a
                          significant increase in
                          distress indicators.
                        </p>

                        <small>
                          2 hours ago
                        </small>

                      </div>

                    </button>


                    <button
                      type="button"
                      className="notification-item warning"
                      onClick={() =>
                        handleSearchResultClick(
                          demoSearchItems[1]
                        )
                      }
                    >

                      <div className="notification-item-icon">

                        <CircleAlert
                          size={17}
                        />

                      </div>

                      <div>

                        <strong>
                          High-risk case detected
                        </strong>

                        <p>
                          Case C1001 requires
                          counsellor review.
                        </p>

                        <small>
                          4 hours ago
                        </small>

                      </div>

                    </button>


                    <button
                      type="button"
                      className="notification-item reminder"
                      onClick={() =>
                        handleSearchResultClick(
                          demoSearchItems[2]
                        )
                      }
                    >

                      <div className="notification-item-icon">

                        <CalendarDays
                          size={17}
                        />

                      </div>

                      <div>

                        <strong>
                          Follow-up overdue
                        </strong>

                        <p>
                          {data.overdue_followups}{" "}
                          follow-ups require attention.
                        </p>

                        <small>
                          Today
                        </small>

                      </div>

                    </button>

                  </div>


                  <button
                    type="button"
                    className="notification-view-all"
                    onClick={() =>
                      handleNavigation(
                        "alerts"
                      )
                    }
                  >

                    View all alerts

                    <ChevronRight
                      size={16}
                    />

                  </button>

                </div>

              )}

            </div>


            {/* PROFILE */}

            <div
              className="profile-wrapper"
              ref={profileRef}
            >

              <button
                type="button"
                className={`counsellor-profile ${
                  profileOpen
                    ? "profile-active"
                    : ""
                }`}
                onClick={
                  toggleProfile
                }
                aria-label="Open counsellor profile menu"
                aria-expanded={
                  profileOpen
                }
                aria-haspopup="menu"
              >

                <div className="profile-avatar">

                  <UserRound size={20} />

                </div>


                <div className="profile-main-info">

                  <strong>
                    {counsellorName}
                  </strong>

                  <small>
                    {assignedDistrict}
                  </small>

                </div>


                <span className="profile-active-badge">
                  Active
                </span>


                <ChevronDown
                  size={16}
                  className={`profile-chevron ${
                    profileOpen
                      ? "profile-chevron-open"
                      : ""
                  }`}
                />

              </button>


              {profileOpen && (

                <div
                  className="profile-dropdown"
                  role="menu"
                  aria-label="Counsellor profile menu"
                >

                  <div className="profile-dropdown-top">

                    <div className="profile-dropdown-avatar">

                      <UserRound size={20} />

                      <span className="profile-dropdown-online" />

                    </div>


                    <div className="profile-dropdown-identity">

                      <strong>
                        {counsellorName}
                      </strong>

                      <span>
                        NirbhayMind Counsellor
                      </span>

                    </div>


                    <span className="profile-session-badge">

                      <span className="profile-session-dot" />

                      Active

                    </span>

                  </div>


                  <div className="profile-location-row">

                    <MapPin size={15} />

                    <div>

                      <span>
                        Assigned District
                      </span>

                      <strong>
                        {assignedDistrict}
                      </strong>

                    </div>

                  </div>


                  <div className="profile-quick-grid">

                    <div>

                      <span>
                        Role
                      </span>

                      <strong>
                        Counsellor
                      </strong>

                    </div>


                    <div>

                      <span>
                        Registered
                      </span>

                      <strong>
                        {
                          data.total_registered_victims
                        }
                      </strong>

                    </div>

                  </div>


                  <div className="profile-portal-status">

                    <div className="portal-status-icon">

                      <HeartPulse size={15} />

                    </div>

                    <div>

                      <strong>
                        Portal status
                      </strong>

                      <span>
                        Monitoring services active
                      </span>

                    </div>

                    <span className="portal-status-dot" />

                  </div>


                  <div className="profile-last-updated">

                    <CalendarDays size={14} />

                    <span>
                      District data updated
                    </span>

                    <strong>
                      {data.last_updated}
                    </strong>

                  </div>


                  <div className="profile-dropdown-divider" />


                  <button
                    type="button"
                    className="profile-dropdown-item"
                    onClick={() => handleNavigation("profile")}
                    role="menuitem"
                  >

                    <div className="profile-item-icon">

                      <UserRound size={17} />

                    </div>


                    <div className="profile-item-copy">

                      <strong>
                        My Profile
                      </strong>

                      <small>
                        View counsellor information
                      </small>

                    </div>


                    <ChevronRight
                      size={15}
                      className="profile-item-arrow"
                    />

                  </button>


                  <button
                    type="button"
                    className="profile-dropdown-item"
                    onClick={() => handleNavigation("settings")}
                    role="menuitem"
                  >

                    <div className="profile-item-icon">

                      <Settings size={17} />

                    </div>


                    <div className="profile-item-copy">

                      <strong>
                        Account Settings
                      </strong>

                      <small>
                        Manage portal preferences
                      </small>

                    </div>


                    <ChevronRight
                      size={15}
                      className="profile-item-arrow"
                    />

                  </button>


                  <div className="profile-dropdown-divider" />


                  <button
                    type="button"
                    className="profile-dropdown-item logout-item"
                    onClick={
                      handleLogout
                    }
                    role="menuitem"
                  >

                    <div className="profile-item-icon">

                      <LogOut size={17} />

                    </div>


                    <div className="profile-item-copy">

                      <strong>
                        Logout
                      </strong>

                      <small>
                        Sign out of counsellor portal
                      </small>

                    </div>

                  </button>

                </div>

              )}

            </div>

          </div>

        </header>


        {activeSection === "profile" && (
          <div className="dashboard-content counsellor-account-page">
            <section className="dashboard-heading">
              <div>
                <p className="eyebrow">COUNSELLOR ACCOUNT</p>
                <h1>My Profile</h1>
                <p>Review your counsellor identity and assigned service area.</p>
              </div>
              <div className="date-display"><UserRound size={17} /> Profile overview</div>
            </section>

            <section className="counsellor-account-hero dashboard-card">
              <div className="counsellor-account-avatar"><UserRound size={30} /></div>
              <div>
                <span className="operations-eyebrow">REGISTERED COUNSELLOR</span>
                <h2>{counsellorName}</h2>
                <p>{profile?.email || profile?.email_address || "Email not provided in account profile"}</p>
              </div>
              <span className="counsellor-account-status">Active session</span>
            </section>

            <section className="dashboard-card counsellor-account-details">
              <div className="card-title-row"><div><h3>Professional information</h3><p>Account details supplied by the counsellor portal</p></div><ShieldAlert size={20} /></div>
              <div className="counsellor-account-detail-grid">
                <div><span>Full name</span><strong>{counsellorName}</strong></div>
                <div><span>Counsellor ID</span><strong>{profile?.counsellor_id || profile?.counsellorId || profile?.id || "Not available"}</strong></div>
                <div><span>Role</span><strong>{profile?.role || "Counsellor"}</strong></div>
                <div><span>Assigned district</span><strong>{assignedDistrict}</strong></div>
                <div><span>State</span><strong>{assignedState}</strong></div>
                <div><span>Registered victims in district</span><strong>{data.total_registered_victims}</strong></div>
              </div>
              <small className="operations-note">Profile fields are read-only here. Contact your portal administrator to correct official account or assignment details.</small>
            </section>
          </div>
        )}

        {activeSection === "settings" && (
          <div className="dashboard-content counsellor-account-page">
            <section className="dashboard-heading">
              <div>
                <p className="eyebrow">PREFERENCES & SECURITY</p>
                <h1>Account Settings</h1>
                <p>Manage the appearance and local notification preference for this session.</p>
              </div>
              <div className="date-display"><Settings size={17} /> Account preferences</div>
            </section>

            <section className="dashboard-card counsellor-settings-card">
              <div className="card-title-row"><div><h3>Appearance</h3><p>Choose the dashboard theme you prefer</p></div>{theme === "dark" ? <Moon size={20} /> : <Sun size={20} />}</div>
              <div className="counsellor-setting-row">
                <div><strong>{theme === "dark" ? "Dark mode" : "Light mode"}</strong><span>Your theme choice is saved on this device.</span></div>
                <button type="button" className="counsellor-setting-action" onClick={onToggleTheme}>{theme === "dark" ? "Switch to light" : "Switch to dark"}</button>
              </div>
            </section>

            <section className="dashboard-card counsellor-settings-card">
              <div className="card-title-row"><div><h3>Notifications</h3><p>Control the notification preference shown in this dashboard</p></div><Bell size={20} /></div>
              <div className="counsellor-setting-row">
                <div><strong>Dashboard notifications</strong><span>{accountNotifications ? "Enabled for this session" : "Muted in this session"}</span></div>
                <button type="button" className={`counsellor-setting-switch ${accountNotifications ? "active" : ""}`} role="switch" aria-checked={accountNotifications} onClick={() => setAccountNotifications((value) => !value)}><span /></button>
              </div>
              <small className="operations-note">This is a local interface preference only; it does not change server-side alerts or email/SMS delivery.</small>
            </section>

            <section className="dashboard-card counsellor-settings-card">
              <div className="card-title-row"><div><h3>Account security</h3><p>Session and access information</p></div><ShieldAlert size={20} /></div>
              <div className="counsellor-account-detail-grid">
                <div><span>Portal role</span><strong>Counsellor</strong></div>
                <div><span>Session status</span><strong>Signed in</strong></div>
                <div><span>Access scope</span><strong>{assignedDistrict}, {assignedState}</strong></div>
              </div>
              <small className="operations-note">Password changes, multi-factor authentication and session revocation are not available in the current backend.</small>
            </section>
          </div>
        )}

        {/* =====================================================
            DASHBOARD
        ===================================================== */}

        {activeSection ===
          "dashboard" && (

          <div className="dashboard-content">

            <section className="dashboard-heading">

              <div>

                <p className="eyebrow">
                  DISTRICT WELFARE MONITORING
                </p>

                <h1>
                  Hello, {counsellorName}
                </h1>

                <p>
                  Here's the latest overview of
                  victim wellbeing, cases and
                  welfare interventions in{" "}
                  {assignedDistrict}.
                </p>

              </div>

              <div className="date-display">

                <CalendarDays size={17} />

                {data.last_updated}

              </div>

            </section>
           

            {/* SUMMARY CARDS */}

            <section className="summary-grid">

              <SummaryCard
                icon={<Users />}
                title="Registered Victims"
                value={
                  data.total_registered_victims
                }
                subtitle={`${data.new_registrations} new registrations`}
                type="green"
              />

              <SummaryCard
                icon={<CircleAlert />}
                title="At Risk"
                value={
                  data.high_risk_victims +
                  data.moderate_risk_victims
                }
                subtitle={`${highRiskPercentage}% high-risk`}
                type="sunset"
              />

              <SummaryCard
                icon={<HeartPulse />}
                title="Under Intervention"
                value={
                  data.total_interventions
                }
                subtitle={`${data.pending_interventions} pending`}
                type="yellow"
              />

              <SummaryCard
                icon={<TrendingUp />}
                title="Stable Wellbeing"
                value={
                  data.stable_wellbeing
                }
                subtitle={`${data.improving_wellbeing} improving`}
                type="olive"
              />

            </section>

            <CounsellorOperationsPanel
              assignedDistrict={assignedDistrict}
              counsellorName={counsellorName}
            />

            {/* MAIN ANALYTICS GRID */}

            <section className="analytics-grid">


              {/* CURRENT WELLBEING */}

              <div className="dashboard-card wellbeing-trend">

                <div className="card-title-row">

                  <div>

                    <h3>
                      Mental Well-being Overview
                    </h3>

                    <p>
                      District-level wellbeing
                      indicators
                    </p>

                  </div>

                  <select defaultValue="current">

                    <option value="current">
                      Current
                    </option>

                    <option value="previous">
                      Previous Period
                    </option>

                  </select>

                </div>


                <div className="wellbeing-metrics">

                  <Metric
                    label="Distress"
                    value={
                      data.average_distress_score
                    }
                  />

                  <Metric
                    label="Mood"
                    value={
                      data.average_mood_score
                    }
                  />

                  <Metric
                    label="Stress"
                    value={
                      data.average_stress_score
                    }
                  />

                  <Metric
                    label="Anxiety"
                    value={
                      data.average_anxiety_score
                    }
                  />

                  <Metric
                    label="Sleep"
                    value={
                      data.average_sleep_score
                    }
                  />

                </div>


                <div className="wellbeing-status">

                  <StatusItem
                    label="Improving"
                    value={
                      data.improving_wellbeing
                    }
                    type="improving"
                  />

                  <StatusItem
                    label="Stable"
                    value={
                      data.stable_wellbeing
                    }
                    type="stable"
                  />

                  <StatusItem
                    label="Declining"
                    value={
                      data.declining_wellbeing
                    }
                    type="declining"
                  />

                </div>

              </div>


              {/* DISTRICT WELLBEING TREND */}

              <div className="dashboard-card district-wellbeing-trend-card">

                <WellbeingTrendChart
                  district={
                    assignedDistrict
                  }
                  trend={
                    demoDistrictWellbeingTrend
                  }
                />

              </div>


              {/* RISK DISTRIBUTION */}

              <div className="dashboard-card risk-card">

                <div className="card-title-row">

                  <div>

                    <h3>
                      Risk Distribution
                    </h3>

                    <p>
                      Current district-level
                      risk profile
                    </p>

                  </div>

                </div>


                <div className="risk-visual">

                  <div
                    className="risk-donut"
                    style={{
                      background:
                        riskTotal > 0
                          ? `conic-gradient(
                              #7A2638 0 ${
                                (
                                  data.high_risk_victims /
                                  riskTotal
                                ) *
                                100
                              }%,
                              #E58A4E ${
                                (
                                  data.high_risk_victims /
                                  riskTotal
                                ) *
                                100
                              }% ${
                                (
                                  (
                                    data.high_risk_victims +
                                    data.moderate_risk_victims
                                  ) /
                                  riskTotal
                                ) *
                                100
                              }%,
                              #A8B86B ${
                                (
                                  (
                                    data.high_risk_victims +
                                    data.moderate_risk_victims
                                  ) /
                                  riskTotal
                                ) *
                                100
                              }% 100%
                            )`
                          : "#A8B86B",
                    }}
                  >

                    <div>

                      <strong>
                        {riskTotal}
                      </strong>

                      <span>
                        Total Cases
                      </span>

                    </div>

                  </div>


                  <div className="risk-legend">

                    <RiskLegend
                      label="High Risk"
                      value={
                        data.high_risk_victims
                      }
                      type="high"
                    />

                    <RiskLegend
                      label="Moderate Risk"
                      value={
                        data.moderate_risk_victims
                      }
                      type="moderate"
                    />

                    <RiskLegend
                      label="Low Risk"
                      value={
                        data.low_risk_victims
                      }
                      type="low"
                    />

                  </div>

                </div>


                <div className="crisis-banner">

                  <ShieldAlert size={18} />

                  <span>

                    <strong>
                      {data.crisis_cases}
                    </strong>{" "}
                    active crisis cases
                    require immediate
                    attention.

                  </span>

                </div>

              </div>

            </section>


            {/* =================================================
                NATIONWIDE INDIA STATE RISK OVERVIEW
            ================================================= */}

            <section className="dashboard-card state-map-card">

              <div className="card-title-row">

                <div>

                  <h3>
                    Nationwide Overview
                  </h3>

                  <p>
                    India-wide risk context
                    by state
                  </p>

                </div>


                <div className="state-map-badge">

                  <MapPin size={14} />

                  {assignedDistrict}

                </div>

              </div>


              <div className="state-map-content">


                {/* INDIA MAP */}

                <div className="india-map-wrapper">

                  <ComposableMap
                    projection="geoMercator"
                    projectionConfig={{
                      center: [
                        82.5,
                        24.5,
                      ],
                      scale: 760,
                    }}
                    width={620}
                    height={420}
                    className="india-risk-map"
                    aria-label="India state risk map"
                  >

                    <Geographies
                      geography={
                        INDIA_STATES_GEO_URL
                      }
                    >

                      {({
                        geographies,
                      }) =>
                        geographies.map(
                          (geo) => {

                            const stateName =
                              geo.properties
                                ?.ST_NM
                                ?.trim() ||

                              geo.properties
                                ?.NAME_1
                                ?.trim() ||

                              geo.properties
                                ?.NAME
                                ?.trim() ||

                              geo.properties
                                ?.name
                                ?.trim() ||

                              "";


                            const risk =
                              getStateRisk(
                                stateName,
                                stateRiskData
                              );


                            const share =
                              risk.shares[activeStateRiskLayer.key];
                            const stateColor =
                              getStateShareColor(
                                share,
                                activeStateRiskLayer.color
                              );


                            const isSelected =
                              normalizeStateName(
                                stateName
                              ) ===
                              normalizeStateName(
                                assignedState
                              );


                            return (

                              <Geography
                                key={
                                  geo.rsmKey
                                }

                                geography={
                                  geo
                                }

                                title={`${stateName}: ${activeStateRiskLayer.label} ${share === null ? "No Data" : `${share.toFixed(1)}%`} (${risk.high} high / ${risk.moderate} moderate / ${risk.low} low of ${risk.total} registered victims)`}

                                data-risk-layer={activeStateRiskLayer.key}

                                data-risk-share={
                                  share === null ? "no-data" : share.toFixed(2)
                                }

                                className={
                                  isSelected
                                    ? "india-state selected-state"
                                    : "india-state"
                                }

                                fill={stateColor}

                                stroke="#FAF7EF"

                                strokeWidth={
                                  isSelected
                                    ? 1.8
                                    : 0.8
                                }

                                tabIndex={
                                  -1
                                }

                              />

                            );

                          }
                        )
                      }

                    </Geographies>

                  </ComposableMap>

                </div>


                {/* STATE RISK LEGEND */}

                <div className="state-map-risk-legend">

                  <div className="state-map-risk-title">
                    Risk share by state
                  </div>

                  <div
                    className="state-map-layer-controls"
                    role="group"
                    aria-label="Select risk category shown on the India map"
                  >
                    {stateRiskLayers.map((layer) => (
                      <button
                        key={layer.key}
                        type="button"
                        className={
                          stateMapLayer === layer.key
                            ? "state-map-layer-button active"
                            : "state-map-layer-button"
                        }
                        aria-pressed={stateMapLayer === layer.key}
                        onClick={() => setStateMapLayer(layer.key)}
                      >
                        <span
                          className="state-map-risk-dot"
                          style={{ background: layer.color }}
                        />
                        {layer.label}
                      </button>
                    ))}
                  </div>

                  <div className="state-map-share-legend">
                    <span>{activeStateRiskLayer.label} victims</span>
                    <div
                      className="state-map-share-gradient"
                      role="img"
                      aria-label={`${activeStateRiskLayer.label} share color scale from 0 to 100 percent`}
                      style={{
                        background: `linear-gradient(to right, #F9F6EF, ${activeStateRiskLayer.color})`,
                      }}
                    />
                    <div className="state-map-share-ticks" aria-hidden="true">
                      <span>0%</span>
                      <span>25%</span>
                      <span>50%</span>
                      <span>75%</span>
                      <span>100%</span>
                    </div>
                    <div className="map-risk-legend-item">
                      <span
                        className="state-map-risk-dot"
                        style={{ background: "#F1E7E3" }}
                      />
                      <span>No registered data</span>
                    </div>
                  </div>


                  <div className="map-selected-state">

                    <span>
                      Assigned State
                    </span>

                    <strong>
                      {assignedState}
                    </strong>

                    <small>
                      {activeStateRiskLayer.label}: {
                        getStateRisk(assignedState, stateRiskData).shares[
                          activeStateRiskLayer.key
                        ] === null
                          ? "No Data"
                          : `${Math.round(
                              getStateRisk(assignedState, stateRiskData)
                                .shares[activeStateRiskLayer.key]
                            )}%`
                      }
                    </small>

                  </div>


                  <div className="map-total-victims">

                    <span>
                      State registered victims
                    </span>

                    <strong>
                      {
                        getStateRisk(
                          assignedState,
                          stateRiskData
                        ).total
                      }
                    </strong>

                  </div>


                  <div className="map-selected-breakdown">

                    <div>

                      <span>
                        High
                      </span>

                      <strong>
                        {
                          getStateRisk(
                            assignedState,
                            stateRiskData
                          ).high
                        }
                      </strong>
                      <small>
                        {getStateRisk(assignedState, stateRiskData).shares.high === null
                          ? "No Data"
                          : `${Math.round(getStateRisk(assignedState, stateRiskData).shares.high)}%`}
                      </small>

                    </div>


                    <div>

                      <span>
                        Moderate
                      </span>

                      <strong>
                        {
                          getStateRisk(
                            assignedState,
                            stateRiskData
                          ).moderate
                        }
                      </strong>
                      <small>
                        {getStateRisk(assignedState, stateRiskData).shares.moderate === null
                          ? "No Data"
                          : `${Math.round(getStateRisk(assignedState, stateRiskData).shares.moderate)}%`}
                      </small>

                    </div>


                    <div>

                      <span>
                        Low
                      </span>

                      <strong>
                        {
                          getStateRisk(
                            assignedState,
                            stateRiskData
                          ).low
                        }
                      </strong>
                      <small>
                        {getStateRisk(assignedState, stateRiskData).shares.low === null
                          ? "No Data"
                          : `${Math.round(getStateRisk(assignedState, stateRiskData).shares.low)}%`}
                      </small>

                    </div>

                  </div>

                </div>

              </div>

            </section>
        {/* =================================================
          DISTRICT-WISE RISK OVERVIEW
          ================================================= */}

          <DistrictRiskOverview
            district={assignedDistrict}
            state={assignedState}
            districtRiskData={districtRiskData}
            onViewAll={() => handleNavigation("cases")}
          />
          

            {/* LOWER GRID */}

            <section className="lower-dashboard-grid">


              {/* ALERTS */}

              <div className="dashboard-card alerts-card">

                <div className="card-title-row">

                  <div>

                    <h3>
                      Recent High-Risk Alerts
                    </h3>

                    <p>
                      Cases requiring counsellor
                      attention
                    </p>

                  </div>

                  <button
                    type="button"
                    className="view-all-button"
                    onClick={() =>
                      handleNavigation(
                        "alerts"
                      )
                    }
                  >

                    View all

                    <ChevronRight
                      size={15}
                    />

                  </button>

                </div>


                <AlertItem
                  caseId="V1001"
                  message="Significant increase in distress indicators"
                  time="2 hours ago"
                  critical
                />

                <AlertItem
                  caseId="C1001"
                  message="Repeated distress signals detected"
                  time="4 hours ago"
                />

                <AlertItem
                  caseId="V1002"
                  message="No response for 3 consecutive days"
                  time="6 hours ago"
                />

              </div>


              {/* COUNSELLING */}

              <div className="dashboard-card counselling-card">

                <div className="card-title-row">

                  <div>

                    <h3>
                      Counselling Overview
                    </h3>

                    <p>
                      Current counselling workload
                    </p>

                  </div>

                  <MessageCircle
                    size={20}
                  />

                </div>


                <div className="counselling-progress">

                  <div className="progress-label">

                    <span>
                      Completed
                    </span>

                    <strong>
                      {
                        data.counselling_completed
                      }
                      /
                      {
                        data.counselling_required
                      }
                    </strong>

                  </div>


                  <div className="progress-track">

                    <div
                      className="progress-fill"
                      style={{
                        width: `${
                          data.counselling_required
                            ? (
                                data.counselling_completed /
                                data.counselling_required
                              ) *
                              100
                            : 0
                        }%`,
                      }}
                    />

                  </div>

                </div>


                <div className="counselling-stats">

                  <div>

                    <strong>
                      {
                        data.pending_counselling
                      }
                    </strong>

                    <span>
                      Pending
                    </span>

                  </div>


                  <div>

                    <strong>
                      {
                        data.pending_followups
                      }
                    </strong>

                    <span>
                      Follow-ups
                    </span>

                  </div>


                  <div className="danger-stat">

                    <strong>
                      {
                        data.overdue_followups
                      }
                    </strong>

                    <span>
                      Overdue
                    </span>

                  </div>

                </div>


                <button
                  type="button"
                  className="primary-dashboard-button"
                  onClick={() =>
                    handleNavigation(
                      "interventions"
                    )
                  }
                >

                  Manage Counselling

                  <ChevronRight
                    size={17}
                  />

                </button>

              </div>

            </section>


            {/* SUPPORT REQUIREMENTS */}

            <section className="dashboard-card support-overview">

              <div className="card-title-row">

                <div>

                  <h3>
                    Welfare Support Requirements
                  </h3>

                  <p>
                    Current support needs across
                    the district
                  </p>

                </div>

                <FileText size={20} />

              </div>


              <div className="support-grid">

                <SupportItem
                  label="Legal Aid"
                  value={
                    data.legal_aid_required
                  }
                />

                <SupportItem
                  label="Medical Support"
                  value={
                    data.medical_support_required
                  }
                />

                <SupportItem
                  label="Relocation"
                  value={
                    data.relocation_required
                  }
                />

                <SupportItem
                  label="Protection"
                  value={
                    data.protection_required
                  }
                />

                <SupportItem
                  label="High Threat"
                  value={
                    data.high_threat_cases
                  }
                  danger
                />

              </div>

            </section>

          </div>

        )}


        {/* =====================================================
            VICTIMS & CASES
        ===================================================== */}

        {activeSection ===
          "cases" && (

          <div className="dashboard-content">

            <section className="dashboard-heading">

              <div>

                <p className="eyebrow">
                  CASE MANAGEMENT
                </p>

                <h1>
                  Victims & Cases
                </h1>

                <p>
                  Monitor registered victims and
                  their case status across the{" "}
                  {assignedDistrict} district.
                </p>

              </div>

              <div className="date-display">

                <CalendarDays size={17} />

                {data.last_updated}

              </div>

            </section>


            <section className="summary-grid">

              <SummaryCard
                icon={<Users />}
                title="Total Registered"
                value={
                  data.total_registered_victims
                }
                subtitle={`${data.new_registrations} new registrations`}
                type="green"
              />

              <SummaryCard
                icon={<HeartPulse />}
                title="Active Cases"
                value={
                  data.active_victims
                }
                subtitle="Currently active"
                type="olive"
              />

              <SummaryCard
                icon={<ClipboardCheck />}
                title="Closed Cases"
                value={
                  data.closed_cases
                }
                subtitle={`${data.resolved_cases} recently resolved`}
                type="yellow"
              />

              <SummaryCard
                icon={<TrendingUp />}
                title="New Registrations"
                value={
                  data.new_registrations
                }
                subtitle="Recent registrations"
                type="sunset"
              />

            </section>


            <section className="analytics-grid">

              <div className="dashboard-card">

                <div className="card-title-row">

                  <div>

                    <h3>
                      Case Overview
                    </h3>

                    <p>
                      Current case-management
                      status in the district
                    </p>

                  </div>

                </div>


                <div className="wellbeing-metrics">

                  <Metric
                    label="Resolved Cases"
                    value={
                      data.resolved_cases
                    }
                  />

                  <Metric
                    label="Delayed Cases"
                    value={
                      data.delayed_cases
                    }
                  />

                  <Metric
                    label="Upcoming Hearings"
                    value={
                      data.upcoming_hearings
                    }
                  />

                  <Metric
                    label="High Threat Cases"
                    value={
                      data.high_threat_cases
                    }
                  />

                </div>

              </div>


              <div className="dashboard-card">

                <div className="card-title-row">

                  <div>

                    <h3>
                      Case Timeline
                    </h3>

                    <p>
                      District-level case activity
                    </p>

                  </div>

                </div>


                <div className="wellbeing-metrics">

                  <Metric
                    label="Average Case Delay"
                    value={
                      data.average_case_delay_days
                    }
                  />

                  <Metric
                    label="Pending Follow-ups"
                    value={
                      data.pending_followups
                    }
                  />

                  <Metric
                    label="Overdue Follow-ups"
                    value={
                      data.overdue_followups
                    }
                  />

                </div>

              </div>

            </section>


            <section className="dashboard-card support-overview">

              <div className="card-title-row">

                <div>

                  <h3>
                    Case Support Requirements
                  </h3>

                  <p>
                    Current support requirements
                    across active district cases
                  </p>

                </div>

                <ShieldAlert
                  size={20}
                />

              </div>


              <div className="support-grid">

                <SupportItem
                  label="Legal Aid"
                  value={
                    data.legal_aid_required
                  }
                />

                <SupportItem
                  label="Medical Support"
                  value={
                    data.medical_support_required
                  }
                />

                <SupportItem
                  label="Relocation"
                  value={
                    data.relocation_required
                  }
                />

                <SupportItem
                  label="Protection"
                  value={
                    data.protection_required
                  }
                />

                <SupportItem
                  label="High Threat"
                  value={
                    data.high_threat_cases
                  }
                  danger
                />

              </div>

            </section>

          </div>

        )}


        {/* =====================================================
            RISK ALERTS
        ===================================================== */}

        {activeSection ===
          "alerts" && (

          <div className="dashboard-content">

            <section className="dashboard-heading">

              <div>

                <p className="eyebrow">
                  RISK MONITORING
                </p>

                <h1>
                  Risk Alerts
                </h1>

                <p>
                  Monitor critical, high-risk and
                  unresolved alerts requiring
                  counsellor attention in{" "}
                  {assignedDistrict}.
                </p>

              </div>

              <div className="date-display">

                <CalendarDays size={17} />

                {data.last_updated}

              </div>

            </section>


            <section className="summary-grid">

              <SummaryCard
                icon={<Bell />}
                title="Total Alerts"
                value={
                  data.total_alerts
                }
                subtitle={`${data.new_alerts_this_week} this week`}
                type="green"
              />

              <SummaryCard
                icon={<CircleAlert />}
                title="Critical Alerts"
                value={
                  data.critical_alerts
                }
                subtitle={`${data.new_alerts_today} new today`}
                type="sunset"
              />

              <SummaryCard
                icon={<ShieldAlert />}
                title="High-Risk Alerts"
                value={
                  data.high_risk_alerts
                }
                subtitle="Require attention"
                type="yellow"
              />

              <SummaryCard
                icon={<ClipboardCheck />}
                title="Resolved Alerts"
                value={
                  data.resolved_alerts
                }
                subtitle={`${data.unresolved_alerts} unresolved`}
                type="olive"
              />

            </section>


            <section className="analytics-grid">

              <div className="dashboard-card">

                <div className="card-title-row">

                  <div>

                    <h3>
                      Alert Status
                    </h3>

                    <p>
                      Current district-level
                      alert distribution
                    </p>

                  </div>

                </div>


                <div className="wellbeing-metrics">

                  <Metric
                    label="Unresolved Alerts"
                    value={
                      data.unresolved_alerts
                    }
                  />

                  <Metric
                    label="Resolved Alerts"
                    value={
                      data.resolved_alerts
                    }
                  />

                  <Metric
                    label="Critical Alerts"
                    value={
                      data.critical_alerts
                    }
                  />

                  <Metric
                    label="High-Risk Alerts"
                    value={
                      data.high_risk_alerts
                    }
                  />

                </div>

              </div>


              <div className="dashboard-card">

                <div className="card-title-row">

                  <div>

                    <h3>
                      Recent Activity
                    </h3>

                    <p>
                      Latest alert activity in{" "}
                      {assignedDistrict}
                    </p>

                  </div>

                  <Bell size={20} />

                </div>


                <div className="metric-list">

                  <Metric
                    label="New Alerts Today"
                    value={
                      data.new_alerts_today
                    }
                  />

                  <Metric
                    label="New Alerts This Week"
                    value={
                      data.new_alerts_this_week
                    }
                  />

                  <Metric
                    label="Unresolved"
                    value={
                      data.unresolved_alerts
                    }
                  />

                </div>

              </div>

            </section>


            <section className="dashboard-card alerts-card">

              <div className="card-title-row">

                <div>

                  <h3>
                    Recent High-Risk Alerts
                  </h3>

                  <p>
                    Alerts requiring counsellor
                    review
                  </p>

                </div>

                <span className="nav-badge">

                  {
                    data.unresolved_alerts
                  }{" "}
                  unresolved

                </span>

              </div>


              <AlertItem
                caseId="V1001"
                message="Significant increase in distress indicators"
                time="2 hours ago"
                critical
              />

              <AlertItem
                caseId="C1001"
                message="Repeated distress signals detected"
                time="4 hours ago"
              />

              <AlertItem
                caseId="V1002"
                message="No response for 3 consecutive days"
                time="6 hours ago"
              />

              <AlertItem
                caseId="C1002"
                message="Rapid deterioration in wellbeing indicators"
                time="Yesterday"
                critical
              />

            </section>


            <section className="dashboard-card support-overview">

              <div className="card-title-row">

                <div>

                  <h3>
                    Alert Priorities
                  </h3>

                  <p>
                    Current distribution of
                    unresolved district alerts
                  </p>

                </div>

                <ShieldAlert
                  size={20}
                />

              </div>


              <div className="support-grid">

                <SupportItem
                  label="Critical"
                  value={
                    data.critical_alerts
                  }
                  danger
                />

                <SupportItem
                  label="High Risk"
                  value={
                    data.high_risk_alerts
                  }
                />

                <SupportItem
                  label="Unresolved"
                  value={
                    data.unresolved_alerts
                  }
                />

                <SupportItem
                  label="Resolved"
                  value={
                    data.resolved_alerts
                  }
                />

                <SupportItem
                  label="New Today"
                  value={
                    data.new_alerts_today
                  }
                />

              </div>

            </section>

          </div>

        )}


        {/* =====================================================
            INTERVENTIONS
        ===================================================== */}

        {activeSection ===
          "interventions" && (

          <div className="dashboard-content">

            <section className="dashboard-heading">

              <div>

                <p className="eyebrow">
                  WELFARE ACTIONS
                </p>

                <h1>
                  Interventions
                </h1>

                <p>
                  Monitor counselling, welfare
                  support and ongoing intervention
                  activities across the district.
                </p>

              </div>

              <div className="date-display">

                <CalendarDays size={17} />

                {data.last_updated}

              </div>

            </section>


            <section className="summary-grid">

              <SummaryCard
                icon={<ClipboardCheck />}
                title="Total Interventions"
                value={
                  data.total_interventions
                }
                subtitle="All district interventions"
                type="green"
              />

              <SummaryCard
                icon={<CircleAlert />}
                title="Pending Interventions"
                value={
                  data.pending_interventions
                }
                subtitle="Require follow-up"
                type="sunset"
              />

              <SummaryCard
                icon={<ClipboardCheck />}
                title="Completed"
                value={
                  data.completed_interventions
                }
                subtitle="Successfully completed"
                type="yellow"
              />

              <SummaryCard
                icon={<HeartPulse />}
                title="Counselling Required"
                value={
                  data.counselling_required
                }
                subtitle="Cases requiring counselling"
                type="olive"
              />

            </section>


            <section className="analytics-grid">

              <div className="dashboard-card">

                <div className="card-title-row">

                  <div>

                    <h3>
                      Counselling Overview
                    </h3>

                    <p>
                      District counselling activity
                    </p>

                  </div>

                  <MessageCircle
                    size={20}
                  />

                </div>


                <div className="wellbeing-metrics">

                  <Metric
                    label="Counselling Required"
                    value={
                      data.counselling_required
                    }
                  />

                  <Metric
                    label="Counselling Completed"
                    value={
                      data.counselling_completed
                    }
                  />

                  <Metric
                    label="Pending Counselling"
                    value={
                      data.pending_counselling
                    }
                  />

                </div>

              </div>


              <div className="dashboard-card">

                <div className="card-title-row">

                  <div>

                    <h3>
                      Follow-up Status
                    </h3>

                    <p>
                      Cases requiring continued
                      attention
                    </p>

                  </div>

                  <CalendarDays
                    size={20}
                  />

                </div>


                <div className="wellbeing-metrics">

                  <Metric
                    label="Pending Follow-ups"
                    value={
                      data.pending_followups
                    }
                  />

                  <Metric
                    label="Overdue Follow-ups"
                    value={
                      data.overdue_followups
                    }
                  />

                  <Metric
                    label="Completed Interventions"
                    value={
                      data.completed_interventions
                    }
                  />

                </div>

              </div>

            </section>


            <section className="dashboard-card support-overview">

              <div className="card-title-row">

                <div>

                  <h3>
                    Welfare Support Requirements
                  </h3>

                  <p>
                    Support categories identified
                    across registered district cases
                  </p>

                </div>

                <HeartPulse size={20} />

              </div>


              <div className="support-grid">

                <SupportItem
                  label="Legal Aid"
                  value={
                    data.legal_aid_required
                  }
                />

                <SupportItem
                  label="Medical Support"
                  value={
                    data.medical_support_required
                  }
                />

                <SupportItem
                  label="Relocation"
                  value={
                    data.relocation_required
                  }
                />

                <SupportItem
                  label="Protection"
                  value={
                    data.protection_required
                  }
                  danger
                />

                <SupportItem
                  label="High Threat"
                  value={
                    data.high_threat_cases
                  }
                  danger
                />

              </div>

            </section>


            <section className="dashboard-card">

              <div className="card-title-row">

                <div>

                  <h3>
                    Intervention Progress
                  </h3>

                  <p>
                    Overall district intervention
                    completion
                  </p>

                </div>

                <TrendingUp size={20} />

              </div>


              <div className="intervention-progress">

                <div className="progress-label">

                  <span>
                    Completed Interventions
                  </span>

                  <strong>

                    {
                      data.completed_interventions
                    }

                    {" / "}

                    {
                      data.total_interventions
                    }

                  </strong>

                </div>


                <div className="progress-track">

                  <div
                    className="progress-fill"
                    style={{
                      width: `${
                        data.total_interventions >
                        0
                          ? Math.round(
                              (
                                data.completed_interventions /
                                data.total_interventions
                              ) *
                                100
                            )
                          : 0
                      }%`,
                    }}
                  />

                </div>

              </div>

            </section>

          </div>

        )}


        {/* =====================================================
            REPORTS & ANALYTICS
        ===================================================== */}

        {activeSection ===
          "reports" && (

          <div className="dashboard-content">

            <section className="dashboard-heading">

              <div>

                <p className="eyebrow">
                  DISTRICT ANALYTICS
                </p>

                <h1>
                  Reports & Analytics
                </h1>

                <p>
                  Review district-level wellbeing,
                  case, risk and intervention
                  trends.
                </p>

              </div>

              <div className="date-display">

                <CalendarDays size={17} />

                {data.last_updated}

              </div>

            </section>


            <section className="summary-grid">

              <SummaryCard
                icon={<Users />}
                title="Registered Victims"
                value={
                  data.total_registered_victims
                }
                subtitle={`${data.active_victims} active cases`}
                type="green"
              />

              <SummaryCard
                icon={<ShieldAlert />}
                title="High-Risk Cases"
                value={
                  data.high_risk_victims
                }
                subtitle={`${data.crisis_cases} crisis cases`}
                type="sunset"
              />

              <SummaryCard
                icon={<HeartPulse />}
                title="Average Distress"
                value={
                  data.average_distress_score
                }
                subtitle="District average"
                type="yellow"
              />

              <SummaryCard
                icon={<ClipboardCheck />}
                title="Interventions"
                value={
                  data.total_interventions
                }
                subtitle={`${data.completed_interventions} completed`}
                type="olive"
              />

            </section>


            {/* DISTRICT WELLBEING TREND ALSO AVAILABLE IN REPORTS */}

            <section className="dashboard-card district-wellbeing-trend-card">

              <WellbeingTrendChart
                district={
                  assignedDistrict
                }
                trend={
                  demoDistrictWellbeingTrend
                }
              />

            </section>


            <section className="analytics-grid">

              <div className="dashboard-card">

                <div className="card-title-row">

                  <div>

                    <h3>
                      Well-being Indicators
                    </h3>

                    <p>
                      Average district-level
                      mental wellbeing scores
                    </p>

                  </div>

                  <HeartPulse
                    size={20}
                  />

                </div>


                <div className="wellbeing-metrics">

                  <Metric
                    label="Distress"
                    value={
                      data.average_distress_score
                    }
                  />

                  <Metric
                    label="Mood"
                    value={
                      data.average_mood_score
                    }
                  />

                  <Metric
                    label="Stress"
                    value={
                      data.average_stress_score
                    }
                  />

                  <Metric
                    label="Anxiety"
                    value={
                      data.average_anxiety_score
                    }
                  />

                  <Metric
                    label="Sleep"
                    value={
                      data.average_sleep_score
                    }
                  />

                </div>

              </div>


              <div className="dashboard-card">

                <div className="card-title-row">

                  <div>

                    <h3>
                      Case Analytics
                    </h3>

                    <p>
                      Current district case activity
                    </p>

                  </div>

                  <FileText
                    size={20}
                  />

                </div>


                <div className="wellbeing-metrics">

                  <Metric
                    label="Resolved Cases"
                    value={
                      data.resolved_cases
                    }
                  />

                  <Metric
                    label="Delayed Cases"
                    value={
                      data.delayed_cases
                    }
                  />

                  <Metric
                    label="Upcoming Hearings"
                    value={
                      data.upcoming_hearings
                    }
                  />

                  <Metric
                    label="High Threat Cases"
                    value={
                      data.high_threat_cases
                    }
                  />

                </div>

              </div>

            </section>


            <section className="dashboard-card">

              <div className="card-title-row">

                <div>

                  <h3>
                    Risk Distribution
                  </h3>

                  <p>
                    Current distribution of
                    district cases by risk level
                  </p>

                </div>

                <ShieldAlert
                  size={20}
                />

              </div>


              <div className="support-grid">

                <SupportItem
                  label="High Risk"
                  value={
                    data.high_risk_victims
                  }
                  danger
                />

                <SupportItem
                  label="Moderate Risk"
                  value={
                    data.moderate_risk_victims
                  }
                />

                <SupportItem
                  label="Low Risk"
                  value={
                    data.low_risk_victims
                  }
                />

                <SupportItem
                  label="Crisis Cases"
                  value={
                    data.crisis_cases
                  }
                  danger
                />

                <SupportItem
                  label="Total Cases"
                  value={
                    riskTotal
                  }
                />

              </div>

            </section>


            <section className="analytics-grid">

              <div className="dashboard-card">

                <div className="card-title-row">

                  <div>

                    <h3>
                      Well-being Status
                    </h3>

                    <p>
                      Current district wellbeing
                      movement
                    </p>

                  </div>

                  <TrendingUp
                    size={20}
                  />

                </div>


                <div className="support-grid">

                  <SupportItem
                    label="Improving"
                    value={
                      data.improving_wellbeing
                    }
                  />

                  <SupportItem
                    label="Stable"
                    value={
                      data.stable_wellbeing
                    }
                  />

                  <SupportItem
                    label="Declining"
                    value={
                      data.declining_wellbeing
                    }
                    danger
                  />

                </div>

              </div>


              <div className="dashboard-card">

                <div className="card-title-row">

                  <div>

                    <h3>
                      Intervention Analytics
                    </h3>

                    <p>
                      District welfare
                      intervention status
                    </p>

                  </div>

                  <ClipboardCheck
                    size={20}
                  />

                </div>


                <div className="support-grid">

                  <SupportItem
                    label="Total"
                    value={
                      data.total_interventions
                    }
                  />

                  <SupportItem
                    label="Completed"
                    value={
                      data.completed_interventions
                    }
                  />

                  <SupportItem
                    label="Pending"
                    value={
                      data.pending_interventions
                    }
                    danger
                  />

                </div>

              </div>

            </section>


            <section className="dashboard-card">

              <div className="card-title-row">

                <div>

                  <h3>
                    Counselling Report
                  </h3>

                  <p>
                    Current counselling workload
                    and completion status
                  </p>

                </div>

                <MessageCircle
                  size={20}
                />

              </div>


              <div className="support-grid">

                <SupportItem
                  label="Required"
                  value={
                    data.counselling_required
                  }
                />

                <SupportItem
                  label="Completed"
                  value={
                    data.counselling_completed
                  }
                />

                <SupportItem
                  label="Pending"
                  value={
                    data.pending_counselling
                  }
                  danger
                />

                <SupportItem
                  label="Follow-ups"
                  value={
                    data.pending_followups
                  }
                />

                <SupportItem
                  label="Overdue"
                  value={
                    data.overdue_followups
                  }
                  danger
                />

              </div>

            </section>


            <section className="dashboard-card">

              <div className="card-title-row">

                <div>

                  <h3>
                    Alert Report
                  </h3>

                  <p>
                    District risk-alert activity
                  </p>

                </div>

                <Bell size={20} />

              </div>


              <div className="support-grid">

                <SupportItem
                  label="Total Alerts"
                  value={
                    data.total_alerts
                  }
                />

                <SupportItem
                  label="Critical"
                  value={
                    data.critical_alerts
                  }
                  danger
                />

                <SupportItem
                  label="High Risk"
                  value={
                    data.high_risk_alerts
                  }
                />

                <SupportItem
                  label="Unresolved"
                  value={
                    data.unresolved_alerts
                  }
                  danger
                />

                <SupportItem
                  label="Resolved"
                  value={
                    data.resolved_alerts
                  }
                />

              </div>

            </section>

          </div>

        )}

      </main>

    </div>
  );
}


/* =====================================================
   SMALL COMPONENTS
===================================================== */


/* =====================================================
   COUNSELLOR OPERATIONS: WORKLOAD, TASKS, CALENDAR,
   ACTIVITY, DISTRICT COMPARISON & SERVICE COVERAGE
===================================================== */

function CounsellorOperationsPanel({
  assignedDistrict,
  counsellorName,
}) {
  const [startDate, setStartDate] = useState("2026-12-08");
  const [endDate, setEndDate] = useState("2026-12-31");
  const [tasks, setTasks] = useState([
    { id: "T-104", title: "Follow up after counselling session", caseId: "V1001", owner: counsellorName, due: "2026-12-08", priority: "High", status: "Pending" },
    { id: "T-105", title: "Review unanswered wellbeing check-in", caseId: "V1002", owner: counsellorName, due: "2026-12-09", priority: "Urgent", status: "Pending" },
    { id: "T-106", title: "Coordinate legal-aid referral", caseId: "V1008", owner: "Riya Sen", due: "2026-12-12", priority: "Normal", status: "Pending" },
    { id: "T-107", title: "Update intervention outcome", caseId: "V1011", owner: counsellorName, due: "2026-11-29", priority: "High", status: "Pending" },
  ]);
  const [districtMetric, setDistrictMetric] = useState("caseload");
  const [coverageDistrict, setCoverageDistrict] = useState(assignedDistrict);
  const [calendarView, setCalendarView] = useState("week");

  const appointments = [
    { id: "A-201", date: "2026-12-08", time: "10:30", person: "Victim V1001", type: "Follow-up", status: "Confirmed" },
    { id: "A-202", date: "2026-12-09", time: "12:00", person: "Victim V1002", type: "Initial counselling", status: "Pending confirmation" },
    { id: "A-203", date: "2026-12-11", time: "15:00", person: "Victim V1008", type: "Progress review", status: "Confirmed" },
    { id: "A-204", date: "2026-12-16", time: "11:30", person: "Victim V1011", type: "Follow-up", status: "Confirmed" },
  ];
  const activities = [
    { date: "2026-12-08", time: "09:45", text: "High-priority alert acknowledged", detail: "Case V1001" },
    { date: "2026-12-07", time: "16:20", text: "Counselling follow-up completed", detail: "Case V0998" },
    { date: "2026-12-06", time: "13:10", text: "Legal-aid referral updated", detail: "Case V1008" },
    { date: "2026-12-04", time: "11:05", text: "New wellbeing review recorded", detail: "Case V1011" },
  ];
  const districtRows = [
    { name: "Kolkata", caseload: 142, followups: 86, coverage: 82 },
    { name: "Howrah", caseload: 118, followups: 78, coverage: 67 },
    { name: "North 24 Parganas", caseload: 164, followups: 73, coverage: 61 },
    { name: "South 24 Parganas", caseload: 131, followups: 69, coverage: 54 },
    { name: "Hooghly", caseload: 97, followups: 91, coverage: 73 },
  ];
  const coverageByDistrict = {
    "Kolkata": { counselling: 88, legal: 82, medical: 76, protection: 71, relocation: 64, centres: 18 },
    "Howrah": { counselling: 72, legal: 67, medical: 61, protection: 58, relocation: 49, centres: 12 },
    "North 24 Parganas": { counselling: 68, legal: 61, medical: 59, protection: 55, relocation: 46, centres: 15 },
    "South 24 Parganas": { counselling: 59, legal: 54, medical: 51, protection: 48, relocation: 42, centres: 11 },
    "Hooghly": { counselling: 78, legal: 73, medical: 70, protection: 66, relocation: 57, centres: 10 },
  };
  const inRange = (date) => date >= startDate && date <= endDate;
  const visibleTasks = tasks.filter((task) => task.due <= endDate && (task.status === "Pending" || inRange(task.due)));
  const calendarEndDate = calendarView === "day"
    ? startDate
    : calendarView === "week"
      ? new Date(new Date(`${startDate}T00:00:00Z`).getTime() + 6 * 86400000).toISOString().slice(0, 10)
      : endDate;
  const visibleAppointments = appointments.filter((appointment) =>
    appointment.date >= startDate &&
    appointment.date <= endDate &&
    appointment.date <= calendarEndDate
  );
  const visibleActivities = activities.filter((activity) => inRange(activity.date));
  const coverage = coverageByDistrict[coverageDistrict] || coverageByDistrict[assignedDistrict] || coverageByDistrict.Kolkata;
  const metricValue = (row) => row[districtMetric];

  const completeTask = (taskId) => {
    setTasks((current) => current.map((task) => task.id === taskId ? { ...task, status: "Completed" } : task));
  };

  return (
    <section className="counsellor-operations">
      <div className="operations-heading">
        <div>
          <span className="operations-eyebrow">COUNSELLOR WORKSPACE</span>
          <h2>Workload & daily operations</h2>
          <p>Manage follow-ups, appointments and district service activity from one place.</p>
        </div>
        <div className="operations-date-filters">
          <label>From <input type="date" value={startDate} max={endDate} onChange={(event) => setStartDate(event.target.value)} /></label>
          <label>To <input type="date" value={endDate} min={startDate} onChange={(event) => setEndDate(event.target.value)} /></label>
          <button type="button" onClick={() => { setStartDate("2026-12-01"); setEndDate("2026-12-31"); }}>This month</button>
        </div>
      </div>

      <div className="operations-workload-grid">
        <article className="operations-card workload-card">
          <div className="operations-card-heading"><div><span className="operations-eyebrow">TEAM CAPACITY</span><h3>Counsellor workload</h3></div><Users size={20} /></div>
          {[
            { name: counsellorName, active: 24, capacity: 30, pending: 7 },
            { name: "Riya Sen", active: 19, capacity: 25, pending: 4 },
            { name: "Arjun Das", active: 27, capacity: 30, pending: 9 },
          ].map((person) => (
            <div className="workload-person" key={person.name}>
              <div className="workload-person-meta"><strong>{person.name}</strong><span>{person.active}/{person.capacity} active cases · {person.pending} pending</span></div>
              <div className="workload-track"><span style={{ width: `${Math.min(100, person.active / person.capacity * 100)}%` }} /></div>
            </div>
          ))}
          <small className="operations-note">Illustrative dashboard data. Workload is a planning indicator, not a staff-performance score.</small>
        </article>

        <article className="operations-card tasks-card">
          <div className="operations-card-heading"><div><span className="operations-eyebrow">ACTION REQUIRED</span><h3>Pending tasks <b>{tasks.filter((task) => task.status === "Pending").length}</b></h3></div><ClipboardCheck size={20} /></div>
          <div className="operations-task-list">
            {visibleTasks.map((task) => (
              <div className={`operations-task ${task.status === "Completed" ? "completed" : ""}`} key={task.id}>
                <div><strong>{task.title}</strong><span>{task.caseId} · Due {task.due} · {task.owner}</span><em className={`task-priority ${task.priority.toLowerCase()}`}>{task.priority}</em></div>
                {task.status === "Pending" ? <button type="button" onClick={() => completeTask(task.id)}>Mark done</button> : <span className="task-done">Completed</span>}
              </div>
            ))}
            {visibleTasks.length === 0 && <p className="operations-empty">No tasks due in this date range.</p>}
          </div>
        </article>
      </div>

      <div className="operations-two-column">
        <article className="operations-card">
          <div className="operations-card-heading"><div><span className="operations-eyebrow">SCHEDULING</span><h3>Counselling appointments</h3></div><CalendarDays size={20} /></div>
          <div className="calendar-view-switch">
            {["day", "week", "month"].map((view) => <button key={view} type="button" className={calendarView === view ? "active" : ""} onClick={() => setCalendarView(view)}>{view}</button>)}
          </div>
          <div className="appointment-list">
            {visibleAppointments.map((appointment) => (
              <div className="appointment-row" key={appointment.id}>
                <div className="appointment-date"><strong>{new Date(`${appointment.date}T00:00:00`).toLocaleDateString("en-IN", { day: "2-digit" })}</strong><span>{new Date(`${appointment.date}T00:00:00`).toLocaleDateString("en-IN", { month: "short" })}</span></div>
                <div className="appointment-info"><strong>{appointment.person}</strong><span>{appointment.type} · {appointment.time}</span></div>
                <em>{appointment.status}</em>
              </div>
            ))}
            {visibleAppointments.length === 0 && <p className="operations-empty">No appointments in this date range.</p>}
          </div>
          <small className="operations-note">{calendarView[0].toUpperCase() + calendarView.slice(1)} agenda · Sample schedule. Appointment creation and rescheduling require a connected scheduling API.</small>
        </article>

        <article className="operations-card">
          <div className="operations-card-heading"><div><span className="operations-eyebrow">AUDIT & UPDATES</span><h3>Recent activity</h3></div><Activity size={20} /></div>
          <div className="activity-list">
            {visibleActivities.map((activity, index) => (
              <div className="activity-row" key={`${activity.date}-${index}`}>
                <span className="activity-dot" />
                <div><strong>{activity.text}</strong><span>{activity.detail} · {activity.date} at {activity.time}</span></div>
              </div>
            ))}
            {visibleActivities.length === 0 && <p className="operations-empty">No activity in this date range.</p>}
          </div>
        </article>
      </div>

      <div className="operations-two-column">
        <article className="operations-card district-comparison-card">
          <div className="operations-card-heading"><div><span className="operations-eyebrow">DISTRICT PERFORMANCE</span><h3>District comparison</h3></div><TrendingUp size={20} /></div>
          <label className="operations-select-label">Compare by <select value={districtMetric} onChange={(event) => setDistrictMetric(event.target.value)}><option value="caseload">Active caseload</option><option value="followups">Follow-up completion (%)</option><option value="coverage">Service coverage (%)</option></select></label>
          <div className="district-comparison-list">
            {districtRows.map((row) => <div className="district-comparison-row" key={row.name}><div><strong>{row.name}</strong><span>{metricValue(row)}{districtMetric === "caseload" ? " cases" : "%"}</span></div><div className="district-comparison-track"><span style={{ width: `${Math.max(2, metricValue(row) / Math.max(...districtRows.map(metricValue)) * 100)}%` }} /></div></div>)}
          </div>
          <small className="operations-note">District figures are illustrative sample values until connected to verified reporting data.</small>
        </article>

        <article className="operations-card service-coverage-card">
          <div className="operations-card-heading"><div><span className="operations-eyebrow">SERVICE ACCESS</span><h3>District service coverage</h3></div><MapPin size={20} /></div>
          <label className="operations-select-label">District <select value={coverageDistrict} onChange={(event) => setCoverageDistrict(event.target.value)}>{Object.keys(coverageByDistrict).map((districtName) => <option key={districtName} value={districtName}>{districtName}</option>)}</select></label>
          <div className="coverage-summary"><strong>{coverage.centres}</strong><span>listed service centres</span></div>
          {[
            ["Counselling", coverage.counselling],
            ["Legal aid", coverage.legal],
            ["Medical support", coverage.medical],
            ["Protection", coverage.protection],
            ["Relocation", coverage.relocation],
          ].map(([label, value]) => <div className="coverage-row" key={label}><div><span>{label}</span><strong>{value}%</strong></div><div className="coverage-track"><span style={{ width: `${value}%` }} /></div></div>)}
          <small className="operations-note">Illustrative coverage indicators, not live verified service availability. Map view above shows district boundaries and risk distribution.</small>
        </article>
      </div>
    </section>
  );
}

function SummaryCard({
  icon,
  title,
  value,
  subtitle,
  type,
}) {

  return (

    <div
      className={`summary-card ${type}`}
    >

      <div className="summary-icon">
        {icon}
      </div>

      <div>

        <span>
          {title}
        </span>

        <strong>
          {value}
        </strong>

        <small>
          {subtitle}
        </small>

      </div>

    </div>

  );

}


function Metric({
  label,
  value,
}) {

  return (

    <div className="metric">

      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>

      <div className="metric-bar">

        <div
          style={{
            width: `${Math.min(
              value,
              100
            )}%`,
          }}
        />

      </div>

    </div>

  );

}


function StatusItem({
  label,
  value,
  type,
}) {

  return (

    <div
      className={`status-item ${type}`}
    >

      <span />

      <label>
        {label}
      </label>

      <strong>
        {value}
      </strong>

    </div>

  );

}


function RiskLegend({
  label,
  value,
  type,
}) {

  return (

    <div
      className={`risk-legend-item ${type}`}
    >

      <span />

      <label>
        {label}
      </label>

      <strong>
        {value}
      </strong>

    </div>

  );

}


function AlertItem({
  caseId,
  message,
  time,
  critical,
}) {

  return (

    <div className="alert-item">

      <div
        className={`alert-icon ${
          critical
            ? "critical"
            : ""
        }`}
      >

        <ShieldAlert
          size={17}
        />

      </div>

      <div className="alert-content">

        <strong>
          Case ID: {caseId}
        </strong>

        <p>
          {message}
        </p>

        <small>
          {time}
        </small>

      </div>

      <ChevronRight
        size={17}
      />

    </div>

  );

}


function SupportItem({
  label,
  value,
  danger,
}) {

  return (

    <div
      className={`support-item ${
        danger
          ? "danger"
          : ""
      }`}
    >

      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>

      <small>
        cases
      </small>

    </div>

  );

}


export default CounsellorDashboard;