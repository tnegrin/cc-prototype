# 🧩 CareConnect Product Requirements Document (Working Draft)
**Date:** 2025-10-29  

---

<details>
<summary><h2>1. Overview</h2></summary>

The project aims to create a centralized digital tool that connects street outreach teams, treatment providers, and administrators to streamline the process of reserving and approving client placements (beds, services, facilities).

> **Note:** This document often avoids mentioning specific departments and teams at the moment due to limited familiarity with terms and lines of responsibility. This needs to be cleaned up.
</details>

---

<details>
<summary><h2>2. Background / Problem Statement</h2></summary>

Street outreach teams struggle to find shelter beds for willing clients due to fragmented requirements, disparate reservation systems, and inconsistent availability. Because convincing clients to accept beds is time-sensitive, speed and simplicity are critical.

The hypothesis is that reducing friction and increasing speed in this process will increase the number of clients using shelters.

Additionally, system-wide capacity measurements are valuable for administrators and policymakers.
</details>

---

<details>
<summary><h2>3. Success Metrics</h2></summary>

### **More Efficient Processes**
- Reduced average time to placement (client encounter → confirmed bed hold)
- Reduced average intake time at DIDO site
- >60% of DIDO sites participating in CareConnect

### **Improved Health Outcomes**
- Increased percentage of clients successfully placed (confirmed bed hold → completed intake)
- Increased bed utilization (occupied/available ratio)

### **Improved Staff Experience**
- Reduced number of calls or texts per placement  
- >70% of NST staff using CareConnect weekly  
- >80% of NST staff perceiving less administrative friction
</details>

---

<details>
<summary><h2>4. Users & Roles</h2></summary>

| **Role** | **Description** | **Key Actions** |
|-----------|-----------------|-----------------|
| **Outreach Worker** | On-the-ground outreach team member | Submit service/bed requests, view status updates |
| **Treatment Provider** | Manages facility or resource availability | Review and approve/deny requests, update capacity |
| **Administrator** | Oversees the entire system | Monitor system-wide availability, manage permissions, report metrics |
</details>

---

<details>
<summary><h2>5. User Stories</h2></summary>

| **Persona** | **User Story** | **Priority** |
|--------------|----------------|---------------|
| Outreach Worker | Reserve a bed or service: As an Outreach Worker, I want to reserve a bed (e.g., SRO, ASC, UX addiction, etc.) so that I can secure placement for a client. | P1 |
| Outreach Worker | Qualify a client: As an Outreach Worker, I want to collect the information needed to qualify a client, so that I can submit a complete application. | P1 |
| Outreach Worker | Review application history: As an Outreach Worker, I want to review my history of applications so I can track the status of my submitted requests. | P1 |
| Outreach Worker | Receive application status updates: As an Outreach Worker, I want to receive real-time updates on a client's application so I know when it's been accepted or denied. | P3 |
| Outreach Worker | Mobile-first and voice input: As a user, I need a mobile-first interface with optional voice/speech input, so I can operate in the field without typing. | P3 |
| Treatment Provider | Update available beds: As a Treatment Provider, I want to be able to update the available beds at my facility. *(Cadence TBD)* | P1 |
| Treatment Provider | Review and act on incoming requests: As a Treatment Provider, I want to receive and review client applications, so that I can approve or deny them promptly. | P1 |
| Treatment Provider | Review application history: As a Treatment Provider, I want to review my history of applications so I can track all requests I've reviewed. | P1 |
| Treatment Provider | Manage notifications and availability: As a Treatment Provider, I want to update my facility's bed or service availability, so Street Teams see accurate information. | P3 |
| Treatment Provider | Monitor incoming activity: As a Treatment Provider, I want to view all incoming requests in a browser dashboard, so I can respond efficiently. | P4 |
| Administrator | System-wide view: As an Administrator, I need a view of all the beds in the system. | P1 |
| Administrator | Review application history: As an Administrator, I want to review the history of all applications so I can monitor system activity and track outcomes. | P1 |
| Administrator | Real-time synchronization: As a system, I need to support real-time updates between Street Team and Provider dashboards, so all users see the latest data. | P2 |
</details>

---

<details>
<summary><h2>6. Desired MVP Features</h2></summary>

These correspond to **P1** user stories:

- Street Teams submitting client service/bed requests  
- Providers managing and approving requests in real time  
- Administrators overseeing capacity and data across all providers  
</details>

---

<details>
<summary><h2>7. Entity Attributes</h2></summary>

### **Treatment Centers**
- Name  
- Location  
- Contact Info  
- Available beds  
- Reserved beds  
- Eligibility criteria  
- Services offered  
- Exclusion list  
- Update method  

### **Clients**
- Identifier  
- Name  
- Description  
- Pets  
- Qualifications  
- Services needed  

### **Street Outreach Team Members**
- Name  
- Team  
- Contact info  
- Platform (phone/tablet/etc.)  
</details>

---

<details>
<summary><h2>8. Potential Treatment Center Capacity Update Methods</h2></summary>

- Integration with existing management system (API)  
- Screen capture / processing via browser extension  
- Manual updates  
- Automated text message  
- Whiteboard with camera / image processing  
- Automated phone call  
- Manual phone call  
</details>

---

<details>
<summary><h2>9. User Interface</h2></summary>

The application should have a separate page for each user type, supporting the key actions and user stories listed above.
</details>
