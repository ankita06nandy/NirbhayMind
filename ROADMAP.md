# NirbhayMind — Product Development Roadmap

> **Building a more connected, accessible and human-centred support ecosystem.**
>
> This document records planned improvements. Items below describe future enhancements and should not be interpreted as features already implemented.

## Counsellor Dashboard

The counsellor workspace should provide a clear operational view of caseloads, follow-ups, service coverage and district-level trends. Its purpose is to help authorised counsellors organise work and make informed, human-led decisions.

### Workload analytics
- Show each counsellor's active caseload, assigned cases, completed interventions and overdue follow-ups.
- Summarise workload by risk level, case stage, district and time period.
- Provide workload distribution views to help supervisors identify uneven allocation and capacity constraints.
- Use transparent, configurable metrics; avoid treating case volume alone as a measure of counsellor performance.

### Pending tasks and action-required panel
- Bring pending follow-ups, unacknowledged alerts, overdue actions and upcoming appointments into one prioritised panel.
- Display task owner, due date, priority, linked case and current status.
- Support task acknowledgement, assignment, reassignment and completion with an auditable action history.
- Distinguish urgent safety-related actions from routine administrative reminders.

### Counselling appointment calendar
- Provide day, week and month calendar views for counselling sessions and follow-ups.
- Show appointment status, assigned counsellor, session type and relevant scheduling notes.
- Support creating, rescheduling and cancelling appointments, with conflict checks and clear status updates.
- Keep appointment details restricted to authorised roles and avoid exposing sensitive information in shared calendar views.

### Recent activity feed
- Display a chronological feed of relevant case updates, alert acknowledgements, appointment changes, follow-up actions and intervention outcomes.
- Include actor, timestamp, action type and linked record, subject to role-based access.
- Support filtering by activity type, counsellor, district and date range.
- Preserve an audit trail for important changes rather than relying on the activity feed as the sole record.

### District comparison analytics
- Compare district-level caseloads, risk distributions, follow-up completion, intervention activity and service availability.
- Allow authorised users to switch metrics and reporting periods.
- Include context such as district population or programme coverage only when reliable, comparable data is available.
- Apply minimum-group thresholds and aggregation to reduce the risk of identifying individuals in small cohorts.

### Detailed district map and service coverage
- Improve the district map with district boundaries, service locations and coverage indicators.
- Show available support categories, referral destinations and service gaps where verified data exists.
- Allow users to select a district to inspect aggregated case and service-coverage summaries.
- Include map legends, data freshness indicators and accessible non-map alternatives such as tables.
- Do not expose victim addresses, precise case locations or other identifying details on the map.

### Advanced date-based filters
- Add consistent date filters across workload, activity, appointments, case trends and district analytics.
- Support preset ranges (today, this week, this month, last 30 days) and custom start/end dates.
- Clarify which date field is being filtered, such as created date, appointment date, last activity or due date.
- Preserve selected filters when navigating between dashboard sections and include the active date range in exports.

## Cross-cutting design and implementation principles

- Keep the interface consistent with NirbhayMind's butter-yellow (`#F5E7A8`), sunset (`#E99A68`), burgundy (`#8B3547`), deep burgundy (`#4B2635`), warm cream (`#FFF9EC`) and charcoal-plum (`#28212A`) palette.
- Ensure all dashboard components work in both light and dark themes.
- Use role-based permissions, data minimisation and audit logging for sensitive case and wellbeing information.
- Keep risk interpretation and intervention decisions under qualified human review; analytics should support prioritisation, not automate consequential decisions.
- Provide accessible tables and text summaries alongside charts and maps.
- Validate data quality and clearly label missing, delayed or estimated data.

## Suggested implementation order

1. Establish reliable structured data, authentication, role permissions and audit logging.
2. Build task management, appointment scheduling and the recent activity feed.
3. Add workload summaries and advanced date filters.
4. Introduce district comparison analytics and the service-coverage map after validating geographic and service data.
5. Add export and reporting workflows with privacy safeguards.

