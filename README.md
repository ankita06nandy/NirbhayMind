<div align="center">
<img src="./frontend/public/github_logo.png"
     alt="NirbhayMind Logo"
     width="150">
<h1>NIRBHAYMIND</h1>
<h3>AI-Powered Dynamic Mental Health Monitoring &amp; Distress Prediction System for Victims of Atrocities</h3>

<p>
  <b>“For all the battles you've won that nobody knows about.”</b>
</p>

</div>

<div align="center">

[![Frontend](https://img.shields.io/badge/Frontend-React-FFDB58?style=flat-square)](https://react.dev/)
[![Backend](https://img.shields.io/badge/Backend-Node.js-FFDB58?style=flat-square)](https://nodejs.org/)
[![AI](https://img.shields.io/badge/AI-Gemini%203.5%20Flash%20Lite-FFDB58?style=flat-square)](https://ai.google.dev/)
[![Database](https://img.shields.io/badge/Database-Google_Sheets_%2B_CSV-FFDB58?style=flat-square)](https://developers.google.com/sheets)
[![Security](https://img.shields.io/badge/Security-CORS-FFDB58?style=flat-square)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
[![Deployment](https://img.shields.io/badge/Deployment-Vercel-FFDB58?style=flat-square)](https://vercel.com/)


<br>

![SIH](https://img.shields.io/badge/SIH-2026-1976D2?style=flat-square)
![Problem Statement](https://img.shields.io/badge/PS-SIH26094-DE3163?style=flat-square)
![Category](https://img.shields.io/badge/Category-Software-2E7D32?style=flat-square)
![Organization](https://img.shields.io/badge/Organization-Ministry_of_Social_Justice_and_Empowerment_(MoSJE)-6A1B9A?style=flat-square)
![Theme](https://img.shields.io/badge/Theme-MedTech_|_BioTech_|_HealthTech-EF6C00?style=flat-square)

</div>

## Problem Statement

Victims of atrocities may experience prolonged psychological distress due to repeated court dates, legal delays, threats, social isolation, uncertainty, and other challenges throughout the legal and rehabilitation process.

Conventional support mechanisms may depend heavily on victims explicitly reporting that they are distressed. However, victims may be unwilling or unable to repeatedly describe their emotional state because of fear, exhaustion, reluctance, or lack of trust.

Existing support mechanisms can provide legal aid and compensation, but may not continuously monitor changes in mental wellbeing between major case milestones.

The proposed system uses **Artificial Intelligence, Natural Language Processing, behavioural analysis, voice analysis, and longitudinal monitoring to identify changing patterns associated with victim distress**, providing early-warning information and connecting victims with appropriate human-led support.

---

# Proposed Solution

NirbhayMind integrates victim information, wellbeing check-ins, behavioural signals, case information, threat information, and support history into a secure analytical pipeline.

The system:

* Collects information through a multilingual AI chatbot, IVRS, SMS, and mood check-ins
* Validates and preprocesses incoming information
* Applies anonymisation and privacy filtering
* Extracts psychological, linguistic, behavioural, and temporal features
* Analyses sentiment, emotion, speech patterns, and engagement behaviour
* Combines current and historical information to identify distress trajectories
* Generates a **Dynamic Distress Score**
* Classifies the current risk level
* Identifies contributing factors using explainable AI
* Generates early-warning and crisis alerts
* Recommends appropriate support such as counselling, legal aid, protection, relocation, or medical/psychological support
* Enables authorised counsellors and authorities to monitor cases
* Continuously evaluates changes after intervention

The system is designed as a **support and early-warning mechanism**, where AI assists authorised human personnel rather than replacing human-led intervention.

---

# Solution Architecture

```mermaid
flowchart TD

    A["Victim / Complainant"] --> B["Periodic Data Collection"]

    B --> B1["Mood & Self-Assessment"]
    B --> B2["Chatbot / Text Responses"]
    B --> B3["Voice Interaction"]
    B --> B4["Previous Case & Interaction Data"]

    B1 --> C["Data Preprocessing"]
    B2 --> C
    B3 --> C
    B4 --> C

    C --> D["Feature Extraction"]

    D --> D1["Sentiment"]
    D --> D2["Emotion"]
    D --> D3["Stress & Anxiety"]
    D --> D4["Behavioural Indicators"]

    D1 --> E["Distress Score Generation"]
    D2 --> E
    D3 --> E
    D4 --> E

    E --> F["Time-Stamped Distress Scores"]

    F --> G["Longitudinal Trend Analysis"]

    G --> H{"Distress Trend"}

    H --> H1["Improving"]
    H --> H2["Stable"]
    H --> H3["Increasing"]
    H --> H4["Sudden Spike"]

    H1 --> I["Routine Follow-Up"]
    H2 --> I
    H3 --> J["Enhanced Monitoring"]
    H4 --> K["Priority Alert / Escalation"]

    J --> L["Counsellor Review"]
    K --> L

    L --> M["Support / Intervention"]

    M --> N["Follow-Up Assessment"]

    N --> G

    classDef main fill:#EAF3FF,stroke:#1F5A94,stroke-width:1.5px,color:#123B5D;
    classDef analysis fill:#D7E9FF,stroke:#174A7A,stroke-width:2px,color:#0D3152;
    classDef outcome fill:#F4F8FC,stroke:#3D6F9E,stroke-width:1.5px,color:#123B5D;

    class A,B,C,D,E,F,G,L,M,N main;
    class D1,D2,D3,D4,H1,H2,H3,H4 analysis;
    class I,J,K outcome;
```

---

# System Workflow

The system follows a continuous pipeline from victim interaction and data collection to distress prediction, risk assessment, human intervention, and future risk re-evaluation.

```mermaid
flowchart TD

    %% =====================================================
    %% CORE WORKFLOW
    %% =====================================================

    C["Victim / Data Collection"]
    P["Preprocessing"]
    F["Feature Extraction"]
    T["Temporal Analysis"]
    M["AI / ML Prediction"]
    R["Risk Classification"]
    X["Explainable Risk Factors"]
    A["Early-Warning / Crisis Alert"]
    H["Human Review"]
    S["Support Recommendation"]
    I["Intervention"]
    L["Outcome Logging"]
    M2["Continuous Monitoring"]

    %% =====================================================
    %% PRIMARY WORKFLOW
    %% =====================================================

    C --> P
    P --> F
    F --> T
    T --> M
    M --> R
    R --> X
    X --> A
    A --> H
    H --> S
    S --> I
    I --> L
    L --> M2

    %% =====================================================
    %% CONTINUOUS MONITORING LOOP
    %% =====================================================

    M2 --> T


    %% =====================================================
    %% FORMAL ARCHITECTURE-STYLE COLOURING
    %% =====================================================

    classDef main fill:#EAF3FF,stroke:#1F5A94,stroke-width:1.5px,color:#123B5D;
    classDef analysis fill:#D7E9FF,stroke:#174A7A,stroke-width:2px,color:#0D3152;
    classDef outcome fill:#F4F8FC,stroke:#3D6F9E,stroke-width:1.5px,color:#123B5D;

    class C,P,F,T,M,R,X main;
    class A,H,S analysis;
    class I,L,M2 outcome;
```

### Workflow Stages

| Stage                      | Function                                                                          |
| -------------------------- | --------------------------------------------------------------------------------- |
| **Data Collection**        | Collect case, wellbeing, mood, behavioural, voice, threat and support information |
| **Preprocessing**          | Validate, clean, anonymise and privacy-filter incoming data                       |
| **Feature Extraction**     | Extract psychological, linguistic, behavioural, temporal and case features        |
| **Temporal Analysis**      | Compare current signals with previous assessments and trends                      |
| **AI/ML Prediction**       | Generate the Dynamic Distress Score and identify risk patterns                    |
| **Risk Classification**    | Categorise the current risk level                                                 |
| **Explainability**         | Identify major factors contributing to the detected risk                          |
| **Early Warning**          | Generate risk or crisis alerts when concerning patterns emerge                    |
| **Human Review**           | Allow counsellors or authorised personnel to assess the case                      |
| **Support Recommendation** | Connect the victim with appropriate support                                       |
| **Intervention**           | Provide counselling, legal, protection, relocation or medical support             |
| **Continuous Monitoring**  | Track subsequent changes and re-evaluate future risk                              |

---

# AI / ML Component

The AI/ML layer forms the predictive core of NirbhayMind.

It combines information from multiple modalities and analyses both the **current state** and the **trajectory of distress over time**.

The system considers:

| Feature Category    | Examples                                                      |
| ------------------- | ------------------------------------------------------------- |
| **Psychological**   | Mood, stress, anxiety, sleep, emotional state                 |
| **Linguistic**      | Sentiment, emotion, word-choice and language patterns         |
| **Behavioural**     | Interaction frequency, skipped check-ins, shortened responses |
| **Temporal**        | Previous distress score, distress change, trajectory          |
| **Case Factors**    | Threat count, threat severity, case stage, delays             |
| **Support Factors** | Protection status, support history, rehabilitation status     |
| **Voice**           | Speech patterns and voice-stress indicators                   |

These features are combined to create a **Dynamic Distress Score** rather than evaluating each channel independently.

### Machine Learning Pipeline

```mermaid
flowchart TB

    D["Victim / Case Data"]
    C["Data Cleaning & Validation"]
    F["Feature Engineering"]
    T["Temporal Feature Analysis"]
    M["AI / ML Model"]
    V["Risk Prediction"]
    E["Explainable AI"]
    R["Risk Classification"]
    A["Alert Generation"]

    N["New Check-in"]
    P["Preprocessing"]

    D --> C
    C --> F
    F --> T
    T --> M

    M --> V
    M --> E
    V --> R
    E --> R
    R --> A

    N --> P
    P --> F
```

The project proposal describes dynamic distress prediction, current distress prediction, risk classification, trend analysis, and crisis detection as the major functions of the AI/ML engine.

---

# Risk Classification

NirbhayMind categorises detected distress into understandable risk levels.

| Risk Level   | System Interpretation                       | Possible System Response             |
| ------------ | ------------------------------------------- | ------------------------------------ |
| **Low**      | Low current distress indicators             | Continue routine monitoring          |
| **Moderate** | Indicators suggest increasing concern       | Counsellor follow-up                 |
| **High**     | Significant distress or rising-risk pattern | Priority intervention                |
| **Crisis**   | Critical pattern requiring escalation       | Crisis alert and escalation protocol |



---

# Explainable AI

A risk prediction should not be presented as an unexplained number.

NirbhayMind therefore includes an explainability layer that surfaces the factors contributing to the detected risk.

```mermaid
flowchart LR

    D["Victim & Case Data"]
    M["AI / ML Model"]
    S["Dynamic Distress Score"]
    F["Contributing Risk Factors"]
    T["Risk Trend"]
    E["Explainable Risk Assessment"]
    C["Counsellor Dashboard"]

    D --> M
    M --> S
    M --> F
    M --> T

    S --> E
    F --> E
    T --> E

    E --> C
```

### Example Output

| Output                  | Example                              |
| ----------------------- | ------------------------------------ |
| **Risk Level**          | High                                 |
| **Risk Trend**          | Increasing                           |
| **Contributing Factor** | Increased negative sentiment         |
| **Contributing Factor** | Reduced engagement                   |
| **Contributing Factor** | Increasing threat severity           |
| **Contributing Factor** | Significant case delay               |
| **Suggested Support**   | Counselling / Protection / Legal Aid |

The project specifically describes explainable AI as a mechanism through which counsellors can see the major contributing factors behind a changing risk score.

---

# Early-Warning System

```mermaid
flowchart TB

    P["Dynamic Distress Prediction"]
    R{"Risk Level"}

    L["Low"]
    M["Moderate"]
    H["High"]
    C["Crisis"]

    L1["Routine Monitoring"]
    M1["Counsellor Follow-up"]
    H1["Priority Intervention"]
    C1["Crisis Alert"]
    C2["Escalation Protocol"]

    P --> R

    R --> L
    R --> M
    R --> H
    R --> C

    L --> L1
    M --> M1
    H --> H1
    C --> C1
    C1 --> C2
```

The system is designed to identify **rising distress trends before they escalate into a crisis**, enabling earlier and more appropriate support.

---

# Human-in-the-Loop

Human oversight is a central part of the NirbhayMind architecture.

```mermaid
flowchart LR

    A["AI Detects Pattern"]
    B["AI Generates Risk Score"]
    C["AI Explains Contributing Factors"]
    D["System Generates Alert"]
    E["Authorised Counsellor / Authority Reviews"]
    F["Human-led Intervention"]
    G["Outcome Logged"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
```

The AI system provides risk information and recommendations, while counsellors and authorised support personnel remain responsible for interpreting the situation and determining the appropriate intervention.

---

# Application Modules

| Module                      | Purpose                                                           |
| --------------------------- | ----------------------------------------------------------------- |
| **Victim Interface**        | Provide access to mood checks, AI chat, case status and resources |
| **AI Chatbot**              | Enable multilingual conversational interaction                    |
| **Mood Check-in**           | Capture quick wellbeing signals                                   |
| **IVRS / SMS**              | Enable accessible non-web interaction                             |
| **Risk Analysis**           | Generate dynamic distress and risk indicators                     |
| **Explainability**          | Display contributing risk factors                                 |
| **Risk Dashboard**          | Allow authorised personnel to monitor risk                        |
| **Case Monitoring**         | Track victim cases and relevant information                       |
| **Distress Trends**         | Visualise changes in distress over time                           |
| **Intervention Management** | Manage counselling, legal, protection and support actions         |
| **Follow-up Scheduling**    | Support continued monitoring                                      |
| **Support Resources**       | Provide access to relevant assistance                             |

## Counsellor Dashboard — Planned Enhancements

The counsellor workspace will be expanded to support day-to-day case coordination, workload visibility, district-level service planning and timely follow-up.

### Workload & task management

- **Counsellor workload analytics:** Show assigned cases, active caseload, workload distribution, follow-up frequency and pending work to help identify capacity gaps and balance assignments.
- **Pending tasks and action-required panel:** Bring overdue follow-ups, unreviewed risk alerts, upcoming appointments and cases requiring intervention into one prioritised view, with clear status and next actions.
- **Recent activity feed:** Display a time-ordered feed of relevant case updates, check-ins, alert acknowledgements, intervention changes, appointment activity and follow-up notes, subject to role-based access.

### Appointments & scheduling

- **Counselling appointment calendar:** Provide calendar views for upcoming, completed, rescheduled and cancelled appointments, with appointment details, counsellor availability, reminders and follow-up status.

### District insights & service coverage

- **District comparison analytics:** Compare district-level caseload, risk distribution, service utilisation, intervention status, follow-up completion and outcome trends using consistent metrics and clearly defined date ranges.
- **Improved district map and service coverage:** Add a more detailed geographic view of district-wise service availability, counselling centres, support organisations and coverage gaps. Show only verified service information and avoid exposing victim-level locations.
- **Advanced date-based filters:** Allow users to filter dashboards, activity, appointments and reports by custom date range, preset periods, district, counsellor, case status, risk level and intervention type. Keep filter behaviour consistent across dashboard modules.

All dashboard analytics should respect role-based permissions, minimise exposure of sensitive victim information, and distinguish operational indicators from clinical conclusions. Risk alerts and AI-generated recommendations must remain subject to authorised human review.

---

---

# Privacy & Security

Victim mental-health and case information can be highly sensitive. NirbhayMind therefore follows a **Privacy by Design** approach.

```mermaid
flowchart TB

    U["Victim / Data Source"]
    A["Authentication"]
    R["Role-Based Access Control"]
    V["Data Validation"]
    P["Anonymisation / Privacy Filtering"]
    E["Encrypted Communication"]
    D["Secure Database"]
    M["Controlled AI / ML Processing"]
    O["Authorised Dashboard Output"]
    L["Intervention Records"]

    U --> A
    A --> R
    R --> V
    V --> P
    P --> E
    E --> D
    D --> M
    M --> O
    O --> L
```

### Security Measures

* Authentication and authorisation
* Role-Based Access Control
* Anonymisation
* Privacy filtering
* Encrypted communication
* Secure database
* Controlled access to victim records
* Secure intervention records
* Protection of sensitive information

The proposed architecture explicitly includes authentication, authorisation, encryption, anonymisation and role-based access control.

---

# Technology Stack


| Layer                | Technology / Tool                 |
| -------------------- | ---------------------------------- |
| **Frontend**         | React + Vite                       |
| **Backend**          | Node.js + Express                  |
| **AI / ML**          | Google Gemini-3.5-flash-lite                  |
| **Dataset**         | Google Sheets(CSV) + JSON          |
| **Security**         | CORS Configuration, Environment Variables, Server-side API Key Protection     |
| **Authentication**   | Backend Credential Validation      |
| **Deployment**       | Vercel & Render                    |
| **Version Control**  | GitHub                             |


---

# Continuous Monitoring

NirbhayMind is designed around longitudinal monitoring rather than one-time assessment.

```mermaid
flowchart LR

    A["New Check-in"]
    B["Risk Trend Updated"]
    C["Intervention Adjusted"]
    D["Outcome Logged"]
    E["Future Risk Re-evaluated"]
    F["Continuous Monitoring"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> A
```

This feedback loop allows the system to continuously incorporate new check-ins, intervention outcomes, and changing distress trajectories.

---

# Impact & Benefits

| Benefit                         | Description                                                     |
| ------------------------------- | --------------------------------------------------------------- |
| **Early Identification**        | Detect rising distress before it reaches a crisis point         |
| **Improved Continuity of Care** | Keep victims connected to support between case milestones       |
| **Enhanced Access to Support**  | Connect victims with relevant assistance                        |
| **Reduced Isolation**           | Maintain support throughout the legal process                   |
| **Data-Backed Rehabilitation**  | Use longitudinal information to understand rehabilitation needs |
| **Fewer Crisis Incidents**      | Enable earlier intervention                                     |
| **Better Case Monitoring**      | Give authorised personnel a clearer view of distress trends     |
| **Personalised Support**        | Match detected needs with appropriate interventions             |

The proposed impact areas include reduced isolation, early identification of risk, improved continuity of care, enhanced access to support, fewer crisis incidents, and data-backed rehabilitation planning.

---

# Feasibility & Viability

NirbhayMind is designed around established AI/ML and NLP approaches rather than requiring experimental research.

The proposal identifies the following feasibility considerations:

* Uses established AI/ML and NLP techniques
* Combines chatbot, IVRS, mood-check and case inputs
* Supports secure deployment environments
* Uses anonymisation and encryption
* Uses role-based access control
* Can be introduced gradually through a district-level pilot
* Supports earlier intervention
* Can help prioritise cases requiring attention
* Can integrate with existing support structures
* Uses continuous feedback for model refinement

---

# Future Scope

NirbhayMind's next development phases are documented in the project roadmap.

See **[ROADMAP.md](./ROADMAP.md)** for planned improvements across the victim application, counsellor dashboard, reports and analytics, risk alerts, interventions, case management, backend architecture, and advanced capabilities.

The roadmap also defines the shared butter-yellow, sunset, and burgundy visual system for consistent light and dark themes.

---

# Research & References

The NirbhayMind proposal references research and resources related to:

* AI language analysis for PTSD trajectories
* Explainable AI for mental-health risk prediction
* Emotion-aware mental-health chatbots
* AI chatbots for survivors of harassment
* AI systems for vulnerable populations
* SC/ST (Prevention of Atrocities) Act, 1989
* National Helpdesk for Prevention of Atrocities — **14566**
* Dr. Ambedkar National Relief to SC/ST Victims of Atrocities Scheme
* NLP-based mental-health crisis detection and intervention
* Related research in AI-assisted mental-health monitoring

---

# Conclusion

NirbhayMind provides an AI-assisted approach to victim mental-health monitoring by combining **multichannel data collection, NLP, voice analysis, behavioural signals, longitudinal trends, dynamic distress prediction, explainable AI, early-warning alerts, and human-led intervention**.

Rather than relying on a single response or waiting for a visible crisis, the system continuously analyses changing patterns and connects detected needs with appropriate support.

The overall approach can be summarised as:

> **Collect signals → Protect privacy → Understand patterns → Track distress trajectory → Predict risk → Explain why → Alert early → Enable human intervention → Monitor continuously.**

---

<div align="center">

###  NIRBHAYMIND

<br><br>
**Team: Main Characters**

</div>
