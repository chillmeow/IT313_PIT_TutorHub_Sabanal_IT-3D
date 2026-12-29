# TutorHub – USTP Villanueva Campus

![TutorHub Logo](assets/icon.png)

## Student Information

- **Name:** YOUR FULL NAME
- **Course:** IT313 – Mobile Programming
- **Campus:** USTP Villanueva Campus
- **Project:** TutorHub
- **Version:** 1.0.0

## Project Overview

TutorHub is a mobile peer tutoring application designed
as an academic project for USTP Villanueva Campus.

The application allows students to browse tutoring sessions,
make reservations, manage bookings, receive reminders,
and check in using GPS-based location verification.

The application features a USTP-inspired navy blue and
golden yellow interface with a custom graduation cap logo.

## Application Features

- User registration and authentication
- Secure login and logout
- Browse available tutoring sessions
- Search by subject or tutor
- Category filtering
- Favorite tutoring sessions
- Session details
- Session booking and cancellation
- Schedule conflict detection
- My Bookings management
- GPS-based check-in within 200 meters
- Local notification reminders
- Profile photo selection and camera capture
- Persistent user authentication
- Custom USTP-inspired user interface
- Custom application icon and splash screen

## Technology Stack

| Technology           | Purpose                           |
| -------------------- | --------------------------------- |
| React Native         | Mobile application development    |
| Expo                 | Development and native deployment |
| TypeScript           | Type-safe programming             |
| Supabase             | Database and authentication       |
| PostgreSQL           | Database management               |
| TanStack React Query | Server-state management           |
| Zustand              | Local state management            |
| React Navigation     | Screen navigation                 |
| Expo Location        | GPS location verification         |
| Expo Notifications   | Local reminders                   |
| Expo Image Picker    | Profile photo selection           |
| Jest                 | Automated testing                 |
| EAS Build            | Android APK generation            |
| Git and GitHub       | Version control                   |

## Project Structure

```text
TutorHub/
├── assets/
├── src/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── navigation/
│   ├── screens/
│   ├── services/
│   ├── store/
│   ├── theme/
│   ├── types/
│   ├── utils/
│   └── __tests__/
├── supabase/
│   └── schema.sql
├── .env.example
├── .gitignore
├── App.tsx
├── app.json
├── eas.json
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/chillmeow/IT313_PIT_TutorHub_Villanueva_Campus.git
```

### 2. Open the project directory

```bash
cd IT313_PIT_TutorHub_Villanueva_Campus
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure Supabase

Create a Supabase project and execute the database
setup script located in:

```text
supabase/schema.sql
```

Populate the sessions table with sample tutoring sessions.

Create a `.env` file using the variables provided
in `.env.example`.

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_KEY=your_publishable_key
```

Use a publishable or anon key. Never use a service role
or secret key in the mobile application.

### 5. Start the application

```bash
npx expo start --clear
```

Scan the QR code using Expo Go on an Android device.

## Database Configuration

The application uses Supabase with two primary tables:

- `sessions` – stores available tutoring sessions.
- `bookings` – stores student reservations and check-in status.

Supabase Authentication manages registered users.

Row Level Security (RLS) policies restrict users to
accessing and managing their own booking records.

## GPS Check-In

TutorHub calculates the distance between the user's current
GPS location and the configured tutoring session location.

- Maximum check-in distance: 200 meters
- Within 200 meters: Check-in accepted
- Beyond 200 meters: Check-in denied

A designated demonstration location is configured for
academic testing purposes.

## Notification System

Students can schedule local notification reminders for
booked tutoring sessions.

The application also includes a 10-second test notification
option to demonstrate reminder functionality.

## Application Theme

The interface uses a USTP-inspired color palette.

| Color         | Hex Code |
| ------------- | -------- |
| Navy Blue     | #1A1851  |
| Deep Navy     | #100F36  |
| Golden Yellow | #FCB316  |
| Soft Gold     | #FFF3CD  |
| Background    | #F5F6FA  |
| White         | #FFFFFF  |

## Automated Testing

Run the automated tests:

```bash
npm test -- --runInBand
```

Run TypeScript validation:

```bash
npx tsc --noEmit
```

### Testing Results

| Test Suite                  | Status |
| --------------------------- | ------ |
| Distance Calculation        | Passed |
| Session Filtering           | Passed |
| Schedule Conflict Detection | Passed |
| Session Card                | Passed |
| Sessions Screen             | Passed |

- Test suites: 5/5 passed
- Automated tests: 24/24 passed
- TypeScript errors: 0
- Manual end-to-end testing: Passed
- Standalone Android APK testing: Passed

## Android APK

Application version: 1.0.0

Android package: `com.chillmeow.tutorhub`

APK Download:
PASTE YOUR LATEST EAS APK BUILD LINK HERE

The APK can be installed directly on a compatible Android
device without requiring Expo Go.

## Application Screenshots

## Application Screenshots

| Login                      | Registration                  | Sessions                      |
| -------------------------- | ----------------------------- | ----------------------------- |
| ![](screenshots/login.png) | ![](screenshots/register.png) | ![](screenshots/sessions.png) |

| Session Details                      | Booking Form                 | My Bookings                      |
| ------------------------------------ | ---------------------------- | -------------------------------- |
| ![](screenshots/session-details.png) | ![](screenshots/booking.png) | ![](screenshots/my-bookings.png) |

| GPS Check-In                  | Profile                      |
| ----------------------------- | ---------------------------- |
| ![](screenshots/check-in.png) | ![](screenshots/profile.png) |

## Video Demonstration

YouTube Link:
PASTE YOUR VIDEO DEMONSTRATION LINK HERE

## Contributions and Acknowledgments

This academic project was adapted from an existing TutorHub
source code baseline.

The original source code and its license are acknowledged.

Original source author/repository:
INSERT ORIGINAL AUTHOR AND REPOSITORY HERE

Project customizations and implementation work include:

- Independent Supabase backend configuration
- Database schema and security policy setup
- GPS demonstration location configuration
- USTP-inspired user interface customization
- Custom launcher icon and splash screen branding
- Android APK configuration and deployment
- Application validation and end-to-end testing
- Project documentation

## License

See the LICENSE file for applicable licensing information.

---

TutorHub | Learn together. Grow together.
