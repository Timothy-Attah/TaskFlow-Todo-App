# TaskFlow — Smart Todo & Task Management

**Organize Your Work. Prioritize What Matters. Get Things Done.**

TaskFlow is a modern full-stack task management application designed to help users organize their daily activities, manage priorities, track deadlines, and stay productive.

Built with Next.js, TypeScript, Prisma ORM, and MongoDB, TaskFlow provides a secure and intuitive environment for managing personal tasks. It features email/password authentication, optional Google OAuth, user-specific task management, priority levels, due dates, dynamic filtering, and a customizable dark/light interface.

The application combines a clean, responsive user interface with practical functionality and modern full-stack architecture to deliver a seamless task management experience.

## ✨ Features

### 🔐 Authentication & Security

- Email and password authentication.
- Optional Google OAuth sign-in.
- Secure password hashing with bcrypt.
- Protected routes for authenticated users.
- User-scoped task management to keep personal tasks separate.

### 📝 Task Management

- Create, view, update, and delete tasks.
- Mark tasks as completed or active.
- Persistent task storage with MongoDB.
- Organized task management experience.

### 🎯 Priority Management

- Assign Low, Medium, or High priority levels.
- Visual priority badges for quick identification.
- Priority-based task sorting.

### 📅 Due Date Management

- Optional due date selection.
- Highlighting of overdue tasks.
- Better visibility into upcoming deadlines.

### 🔎 Filtering & Organization

- View all tasks.
- Filter active tasks.
- Filter completed tasks.
- Filter tasks by priority.

### 🎨 Theme Customization

- Dark and light theme support.
- Theme preference persisted using localStorage.
- Consistent interface across theme modes.

### 📱 Responsive Design

- Mobile-friendly layouts.
- Responsive components and navigation.
- Optimized experience across desktop, tablet, and mobile devices.

## 🛠️ Tech Stack

| Technology            | Purpose                         |
| --------------------- | ------------------------------- |
| Next.js 16            | Full-stack React framework      |
| React 19              | UI development                  |
| TypeScript            | Type safety                     |
| Tailwind CSS 4        | Styling and responsive design   |
| Prisma ORM 6          | Database access and management  |
| MongoDB               | Database and persistent storage |
| NextAuth.js (Auth.js) | Authentication and OAuth        |
| bcryptjs              | Password hashing                |
| Zod                   | Data validation                 |
| React Icons           | Icon library                    |

## 📸 Screenshots

### Dashboard

The main task management interface, providing users with an organized overview of their tasks and productivity workflow.

![TaskFlow Dashboard](./screenshots/dashboard.png)

### Task Management

Create, update, complete, and organize tasks with priority levels and due dates.

![TaskFlow Task Management](./screenshots/tasks.png)

### Authentication

A secure authentication experience supporting email/password sign-in and optional Google OAuth.

![TaskFlow Authentication](./screenshots/auth.png)

### Dark & Light Themes

Switch between dark and light interfaces with theme preferences saved locally.

![TaskFlow Theme Customization](./screenshots/theme.png)

## 🚀 Getting Started

Follow these instructions to set up and run TaskFlow locally.

### Prerequisites

Make sure you have installed:

- Node.js (20 or later recommended)
- npm, pnpm, yarn, or bun
- MongoDB database (local or MongoDB Atlas)

### 1. Clone the Repository

```bash
git clone https://github.com/Timothy-Attah/TaskFlow-Todo-App.git
```

### 2. Navigate to the Project Directory

```bash
cd taskflow-todos
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Add the following environment variables:

```env
DATABASE_URL="your_mongodb_connection_string"

AUTH_SECRET="your_auth_secret"

AUTH_GOOGLE_ID="your_google_client_id"
AUTH_GOOGLE_SECRET="your_google_client_secret"
```

**Environment variable notes:**

- `DATABASE_URL`: Your MongoDB connection string.
- `AUTH_SECRET`: A secure secret used by Auth.js.
- `AUTH_GOOGLE_ID`: Google OAuth client ID.
- `AUTH_GOOGLE_SECRET`: Google OAuth client secret.

Google OAuth credentials are optional if you only intend to use email/password authentication.

Make sure your Google OAuth redirect URI matches your application's Auth.js callback configuration.

### 5. Generate Prisma Client

```bash
npx prisma generate
```

### 6. Sync Your Database Schema

```bash
npx prisma db push
```

### 7. Start the Development Server

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

## 📦 Available Scripts

| Command               | Description                                        |
| --------------------- | -------------------------------------------------- |
| `npm run dev`         | Starts the development server                      |
| `npm run build`       | Generates Prisma Client and builds the application |
| `npm run start`       | Starts the production server                       |
| `npm run lint`        | Runs ESLint                                        |
| `npm run db:push`     | Synchronizes the Prisma schema with the database   |
| `npm run db:studio`   | Opens Prisma Studio                                |
| `npx prisma generate` | Generates Prisma Client                            |

## 🏗️ Architecture & Implementation

TaskFlow demonstrates modern full-stack application development through the integration of:

- **Authentication:** User registration, sign-in, and optional third-party OAuth authentication.
- **Authorization:** Protected application routes and user-scoped data access.
- **Database Management:** MongoDB integration through Prisma ORM.
- **Data Validation:** Structured validation using Zod.
- **State Persistence:** Database-backed task management and locally persisted theme preferences.
- **Responsive UI:** A component-based interface designed for different screen sizes.

## 🔒 Security Considerations

- **Passwords** are hashed before storage.
- Protected routes restrict access to authenticated users.
- Task operations are scoped to the authenticated user.
- Environment variables are used for sensitive credentials.
- **Google OAuth** credentials are configured separately from application code.

## 🌐 Live Demo

**Explore TaskFlow:**

[View Live Application](https://taskflow-todo-app-theta.vercel.app/)

## 👨‍💻 Author

Developed by **Timothy Attah**.

If you find this project useful or interesting, feel free to explore the repository and leave a **star**!

---

**Built with Next.js, TypeScript, Prisma ORM, MongoDB, and Auth.js.**

<p>This is an amazing tech work</p>

<p>I had issues with the following:</p>

<ul>
  <!-- <li>Working with auth</li> -->
  <!-- <li>Version issues with vercel</li> -->
  <!-- <li>Connecting with the mongodb database</li> -->
  <!-- <li>Typescript linting issues when building the project</li> -->
</ul>
