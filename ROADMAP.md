# NirbhayMind — Product Development Roadmap

> **Building a more connected, accessible and human-centred support ecosystem.**
>
> This roadmap outlines proposed improvements across the victim application, counsellor workspace, analytics, risk monitoring, intervention management, case management, platform infrastructure and future integrations. Items below describe planned enhancements, not necessarily features currently implemented.

## Design language & visual consistency

NirbhayMind will retain its existing warm, reassuring visual identity across every module. The same design tokens should be shared by the victim application, counsellor dashboard, reports, alerts, case records and settings.

| Token | Hex | Intended use |
|---|---|---|
| Butter Yellow | `#F5E7A8` | Highlights, selected states and gentle emphasis |
| Sunset | `#E99A68` | Secondary accents and interactive details |
| Burgundy | `#8B3547` | Primary brand colour, navigation and key actions |
| Deep Burgundy | `#4B2635` | Dark-theme surfaces and emphasis |
| Warm Cream | `#FFF9EC` | Light-theme page backgrounds |
| Charcoal Plum | `#28212A` | Dark-theme page backgrounds |

### Shared interface principles

- Use the same typography, spacing scale, border radii, card patterns and button styles throughout the product.
- Keep burgundy as the primary action and navigation colour; use butter yellow for highlights and selected states.
- Use sunset as a secondary accent rather than a competing primary colour.
- Provide coordinated light and dark theme tokens for page backgrounds, surfaces, text, borders, focus states, hover states and charts.
- Preserve readable contrast and accessible focus indicators in both themes.
- Use consistent chart semantics across modules. Risk severity colours must remain distinct from decorative brand accents and must not rely on colour alone.
- Keep the interface calm, clear and trauma-informed; avoid alarming visual treatments except where an authorised workflow genuinely requires urgent attention.

---

## 1. Main Victim Application

- **Personal Wellness Journal:** Private journaling with mood tracking, search, editing and historical entries.
- **Context-Aware AI Chatbot:** Improve conversational context, session continuity and relevant follow-up responses.
- **Personalised Support Recommendations:** Suggest potentially relevant resources based on check-ins, preferences and wellbeing patterns, with appropriate human oversight.
- **Wellbeing Insights:** Present personal progress visualisations, mood trends and weekly summaries.
- **Expanded Trauma Support Guide:** Organise educational resources, coping strategies and guidance for accessing professional support.
- **Guided Wellness Activities:** Improve meditation, breathing exercises, grounding techniques and relaxation sessions.
- **Dynamic Counsellor Directory:** Use database-driven counsellor profiles, specialisations, availability and contact information instead of hardcoded contacts.
- **Persistent Theme System:** Apply consistent light and dark modes across every screen and save the user's preference.
- **Notification Centre:** Provide configurable notification preferences, reminders and important updates.
- **Accessibility Improvements:** Improve navigation, readability, keyboard support and assistive-technology compatibility.

## 2. Counsellor Dashboard

- **Workload Analytics:** Show each counsellor's workload, active cases and assigned interventions.
- **Action Required Panel:** Highlight pending tasks, overdue follow-ups and unresolved alerts.
- **Appointment Calendar:** Support counselling schedules, appointment management and follow-up reminders.
- **Recent Activity Feed:** Show chronological updates to cases, interventions and counselling activity.
- **District Comparison Analytics:** Compare district-level case distribution, support requirements and service availability.
- **Interactive District Map:** Visualise geographical service coverage and support infrastructure in greater detail.
- **Advanced Date Filters:** Apply custom date ranges and time-based filters across dashboard modules.
- **Report Export:** Generate downloadable PDF and CSV reports with selected filters and summary information.

## 3. Reports & Analytics

- **Intervention Effectiveness:** Analyse intervention progress, outcomes and follow-up completion.
- **Wellbeing Trajectory Analysis:** Compare individual wellbeing trends across selected periods.
- **Case Lifecycle Analytics:** Measure time spent at different case stages and identify delays.
- **Counselling Outcome Statistics:** Track counselling sessions, documented outcomes and service utilisation.
- **Consistent Data Visualisation:** Ensure charts, summary cards and tables use the same validated data definitions.
- **Custom Reporting Periods:** Support daily, weekly, monthly, quarterly and user-defined reporting periods.
- **Trend Analysis:** Identify changes in district-level demand, support requirements and service utilisation.

## 4. Risk Alerts & Monitoring

- **Alert Acknowledgement:** Allow authorised counsellors to acknowledge incoming alerts.
- **Alert Assignment:** Assign alerts to specific counsellors or authorised personnel.
- **Detailed Alert Panels:** Present relevant indicators, timestamps, case references and supporting context.
- **Alert History:** Maintain a chronological record of alerts and actions taken.
- **Advanced Alert Filters:** Filter by priority, status, assigned counsellor and date.
- **Human Review Workflow:** Support acknowledgement, assessment, escalation and resolution stages.
- **Explainable Alert Triggers:** Show the recorded factors contributing to an alert without presenting an AI-generated indicator as a definitive diagnosis.
- **Escalation Management:** Support configurable escalation procedures and appropriate human intervention.

## 5. Intervention Management

- **Individual Intervention Records:** Maintain structured records for each intervention.
- **Detailed Intervention Profiles:** Include objectives, assigned personnel, progress and current status.
- **Intervention Activity Timeline:** Record updates, communications and completed activities.
- **Follow-up Management:** Schedule, track and manage upcoming follow-ups.
- **Outcome Tracking:** Monitor intervention progress and documented outcomes.
- **Counsellor Assignment:** Assign and reassign interventions according to authorised responsibilities.
- **AI-Assisted Recommendations:** Suggest potentially relevant support options for counsellor review.
- **Service Referral Tracking:** Record referrals, service providers and referral status.

## 6. Victims & Case Management

- **Interactive Victim Records:** Make victim profiles and case entries clickable.
- **Detailed Case Profiles:** Present case information, support requirements and current progress.
- **Case Activity Timeline:** Maintain a chronological history of important case events.
- **Dynamic Case Stages:** Update and track progress through configurable case stages.
- **Secure Document Management:** Upload, organise and access authorised case documents.
- **Hearing Date Notifications:** Notify relevant users about hearing-date changes and upcoming dates.
- **Case Delay Analytics:** Identify delayed cases and analyse time spent at different stages.
- **Interactive Support Categories:** Make support requirement categories clickable for detailed information and filtering.
- **Advanced Search & Filtering:** Search victims and cases by district, status, priority, category and date.

## 7. Backend, Database & Security

- **PostgreSQL Migration:** Move from the current demonstration-oriented storage setup to a structured relational database.
- **Database-Driven Records:** Replace hardcoded information with dynamic database-backed records.
- **Authentication & Authorisation:** Implement secure authentication and role-based access control.
- **Structured API Architecture:** Organise backend services into modular, maintainable API layers.
- **Dynamic Notification Services:** Implement event-driven notifications and configurable delivery preferences.
- **Integrated Data Model:** Connect check-ins, risk alerts, interventions, counselling records and case information.
- **Audit Logging:** Record important user actions, administrative changes and sensitive data access events.
- **Data Encryption:** Protect sensitive information in transit and at rest.
- **Consent Management:** Support explicit consent, privacy preferences and controlled data access.
- **Data Validation:** Apply server-side validation, consistent data rules and robust error handling.
- **Backup & Recovery:** Implement automated backups and tested recovery procedures.
- **Data Retention Policies:** Define appropriate retention, archival and deletion procedures.

## 8. Advanced Features & Future Integrations

- **Offline Support:** Enable selected features when connectivity is unavailable, with secure synchronisation when the device reconnects.
- **Voice-Based Check-ins:** Allow users to complete wellbeing check-ins through voice interactions.
- **Multilingual AI Support:** Expand chatbot and support experiences across multiple Indian languages.
- **Accessibility Mode:** Provide simplified navigation, enhanced readability and assistive interaction options.
- **Secure Document Vault:** Introduce encrypted document storage with role-based access.
- **Location-Based Support Directory:** Help users discover relevant nearby counselling and support services.
- **Automated Data Synchronisation:** Synchronise application data across authorised devices and services.
- **Explainable AI Wellbeing Analysis:** Provide understandable, evidence-linked insights with clear limitations and human oversight.

---

## Suggested implementation sequence

| Phase | Focus |
|---|---|
| **1 — Foundation** | PostgreSQL, authentication, permissions, consent and core data architecture |
| **2 — Case workflows** | Victim profiles, case management, intervention records and follow-ups |
| **3 — Operations** | Risk alerts, counsellor dashboard, appointment calendar and assignment workflows |
| **4 — Insights** | Validated reporting, analytics, district comparisons and exports |
| **5 — Personalisation** | AI chatbot improvements, wellbeing insights and reviewed support recommendations |
| **6 — Expansion** | Offline support, voice check-ins, multilingual experiences and integrations |

## Safety, privacy & responsible AI

NirbhayMind is intended to support people in sensitive and potentially high-risk situations. Privacy, consent, security and human oversight should be foundational requirements—not features postponed until the end of development.

- Restrict sensitive records to authorised roles and apply least-privilege access.
- Encrypt sensitive information in transit and at rest, and maintain auditable access records.
- Make consent, data retention and deletion processes clear and enforceable.
- Treat AI outputs as decision-support signals, not diagnoses or automatic determinations.
- Ensure risk alerts can be reviewed, acknowledged, corrected and resolved by authorised people.
- Provide clear explanations and escalation pathways without exposing unnecessary sensitive information.
- Test accessibility, security, reliability and data quality before deploying features to real users.

---

*Roadmap status: proposed. Priorities and delivery timelines may change as requirements, testing and stakeholder feedback evolve.*
