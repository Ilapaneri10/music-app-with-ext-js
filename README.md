# MusicApp: A Full-Stack Music Library Application

This project is a comprehensive, single-page **Music Library Management** application built with a modern Java Spring backend and a rich Ext JS frontend. It serves as a practical, real-world example of building a secure, role-based application with full CRUD (Create, Read, Update, Delete) functionality, demonstrating best practices in both backend API design and frontend UI development.

## Core Technologies

*   **Backend:**
    *   **Java 17**
    *   **Spring Framework** (Core, MVC, Security)
    *   **Spring Data JPA / Hibernate** for database interaction
    *   **MySQL** as the relational database
    *   **Maven** for project and dependency management

*   **Frontend:**
    *   **Ext JS 7.x** (Classic Toolkit) for a rich, desktop-like user interface
    *   **JavaScript (ES5)**

*   **Server:**
    *   **Apache Tomcat**

## Key Features

### 1. Secure Authentication & Password Management
*   **Robust Login/Logout:** User session management is handled securely by Spring Security.
*   **Secure Password Storage:** Passwords are never stored in plain text. They are securely hashed using **BCrypt** via Spring Security's `DelegatingPasswordEncoder`.
*   **Password Reset Flow:** A complete, multi-step password reset process where users are identified, answer a security question, and can securely reset their password.

### 2. Role-Based Access Control (RBAC)
*   The application distinguishes between two primary roles: **`ADMIN`** and **`USER`**.
*   **UI-Level Security:** Frontend components (like "Add/Edit/Delete" buttons and entire admin views) are dynamically shown or hidden based on the logged-in user's role.
*   **API-Level Security:** Backend API endpoints are secured using `@PreAuthorize`, ensuring that only users with the appropriate role can access sensitive data or perform administrative actions.

### 3. Admin Dashboard
*   A dedicated, feature-rich dashboard for administrative tasks, accessible only to users with the `ADMIN` role.
*   Features a clean **Tab Panel** interface for easy navigation between managing users and managing songs.

### 4. Full CRUD Functionality
*   **User Management (Admin Only):**
    *   View a list of all registered users in the system.
    *   Create new users with a specific role (`ADMIN` or `USER`) and custom security credentials.
    *   Delete one or more users with a **bulk-delete** feature using checkbox selection.
*   **Song Management:**
    *   **Admin:** Full CRUD capabilities, including adding new songs, editing existing song details, and deleting one or more songs in bulk.
    *   **User:** View and search the list of available songs.

### 5. Dynamic & Interactive UI
*   **Real-time Grid Filtering:** The song grid includes a search bar that filters the list by artist or title as the user types.
*   **Interactive Grids:** Grids support multi-select via checkboxes, and context-sensitive buttons (like "Edit" and "Delete") are enabled or disabled based on the number of selected rows.
*   **Event-Driven Architecture:** The frontend uses a global event system to decouple components, ensuring that actions (like adding a song) correctly trigger updates in other components (like refreshing the grid).

## How to Run
1.  Ensure you have Java 17, Maven, and a MySQL server installed.
2.  Create a database in MySQL for the application.
3.  Configure the database connection details (URL, username, password) in `src/main/java/com/musicapp/config/JpaConfig.java`.
4.  Build the project using Maven: `mvn clean install`.
5.  Deploy the generated `.war` file to an Apache Tomcat server.
6.  Access the application in your browser (e.g., `http://localhost:8080/musicapp`).
