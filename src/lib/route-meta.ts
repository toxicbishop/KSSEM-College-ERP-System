import { matchPath } from "react-router-dom";

export interface RouteMetaConfig {
  pattern: string;
  title: string;
  description: string;
  robots: string;
  ogImage?: string;
}

export const SITE_NAME = "KSSEM College ERP System";
export const DEFAULT_OG_IMAGE = "/Assets/LandingPage.png";

export const DEFAULT_ROUTE_META: Omit<RouteMetaConfig, "pattern"> = {
  title: `${SITE_NAME} — Unified Campus Management Portal`,
  description:
    "Unified ERP portal for KSSEM students, faculty, and administrators to manage academics, attendance, grades, fees, and campus communication.",
  robots: "index, follow",
  ogImage: DEFAULT_OG_IMAGE,
};

export const ROUTE_META_LIST: RouteMetaConfig[] = [
  // Public routes
  {
    pattern: "/",
    title: `${SITE_NAME} — Unified Campus Management Portal`,
    description:
      "Unified ERP portal for KSSEM students, faculty, and administrators to manage academics, attendance, grades, fees, and campus communication.",
    robots: "index, follow",
    ogImage: "/Assets/LandingPage.png",
  },
  {
    pattern: "/signin",
    title: `Sign In | ${SITE_NAME}`,
    description:
      "Sign in securely to the KSSEM College ERP portal using your institutional ID or email to access dashboards, attendance, grades, and fees.",
    robots: "index, follow",
  },
  {
    pattern: "/signup",
    title: `Create Account | ${SITE_NAME}`,
    description:
      "Register or request access for a KSSEM College ERP account to view academic records, attendance, and campus services.",
    robots: "index, follow",
  },
  {
    pattern: "/about",
    title: `About | ${SITE_NAME}`,
    description:
      "Learn about the KSSEM College ERP System, its full-stack architecture, and the developer behind the platform.",
    robots: "index, follow",
    ogImage: "/KSSEM-College-ERP-System-Architecture.png",
  },
  {
    pattern: "/contact",
    title: `Contact | ${SITE_NAME}`,
    description:
      "Get in touch with the KSSEM College ERP support team for inquiries, technical assistance, or feedback.",
    robots: "index, follow",
  },
  {
    pattern: "/faq",
    title: `FAQ | ${SITE_NAME}`,
    description:
      "Find answers to frequently asked questions about logging in, attendance tracking, grades, fee payments, and using the KSSEM College ERP.",
    robots: "index, follow",
  },
  {
    pattern: "/privacy-policy",
    title: `Privacy Policy | ${SITE_NAME}`,
    description:
      "Read the Privacy Policy for the KSSEM College ERP System detailing how student, faculty, and institutional data is handled and protected.",
    robots: "index, follow",
  },
  {
    pattern: "/terms-of-service",
    title: `Terms of Service | ${SITE_NAME}`,
    description:
      "Review the Terms of Service governing access to and use of the KSSEM College ERP System.",
    robots: "index, follow",
  },
  {
    pattern: "/maintenance",
    title: `System Maintenance | ${SITE_NAME}`,
    description:
      "The KSSEM College ERP System is temporarily undergoing scheduled maintenance. Please check back shortly.",
    robots: "noindex, nofollow",
  },

  // Protected student / app routes
  {
    pattern: "/dashboard",
    title: `Dashboard | ${SITE_NAME}`,
    description:
      "View your personalized KSSEM academic summary, recent announcements, attendance overview, and GPA trends.",
    robots: "noindex, nofollow",
    ogImage: "/Assets/Dashboard.png",
  },
  {
    pattern: "/attendance",
    title: `Attendance | ${SITE_NAME}`,
    description:
      "Track your course-wise attendance records, percentages, and daily attendance calendar in the KSSEM College ERP.",
    robots: "noindex, nofollow",
  },
  {
    pattern: "/grades",
    title: `Grades & Results | ${SITE_NAME}`,
    description:
      "Review semester marks, internal assessment scores, SGPA, and academic grade reports on the KSSEM College ERP.",
    robots: "noindex, nofollow",
  },
  {
    pattern: "/classrooms",
    title: `Digital Classrooms | ${SITE_NAME}`,
    description:
      "Access enrolled classrooms, course updates, and real-time classroom discussions with faculty and peers.",
    robots: "noindex, nofollow",
    ogImage: "/Assets/Classroom.png",
  },
  {
    pattern: "/profile",
    title: `Student Profile | ${SITE_NAME}`,
    description:
      "View and manage your KSSEM student profile, institutional details, and profile update requests.",
    robots: "noindex, nofollow",
  },
  {
    pattern: "/fee-management",
    title: `Fee Management | ${SITE_NAME}`,
    description:
      "Check tuition and institutional fee balances, payment history, and downloadable fee receipts.",
    robots: "noindex, nofollow",
    ogImage: "/Assets/FeePayment.png",
  },
  {
    pattern: "/leave-application",
    title: `Leave Application | ${SITE_NAME}`,
    description:
      "Submit student leave applications with supporting reasons and track approval status in real time.",
    robots: "noindex, nofollow",
  },
  {
    pattern: "/appointments",
    title: `Appointments | ${SITE_NAME}`,
    description:
      "Schedule and manage academic or administrative appointments with KSSEM faculty and staff.",
    robots: "noindex, nofollow",
  },
  {
    pattern: "/voting",
    title: `Campus Voting | ${SITE_NAME}`,
    description:
      "Participate securely in official KSSEM student polls and campus elections.",
    robots: "noindex, nofollow",
  },

  // Admin routes
  {
    pattern: "/admin",
    title: `Admin Dashboard | ${SITE_NAME}`,
    description:
      "Manage KSSEM users, student and faculty records, roles, and institutional ERP operations.",
    robots: "noindex, nofollow",
  },
  {
    pattern: "/admin/audit-logs",
    title: `Audit Logs | ${SITE_NAME}`,
    description:
      "Inspect system-wide security and administrative audit logs across the KSSEM College ERP.",
    robots: "noindex, nofollow",
  },
  {
    pattern: "/admin/notifications",
    title: `Announcements & Notifications | ${SITE_NAME}`,
    description:
      "Create, schedule, and broadcast institutional announcements and campus notifications.",
    robots: "noindex, nofollow",
  },
  {
    pattern: "/admin/requests",
    title: `Admin Requests | ${SITE_NAME}`,
    description:
      "Review and process student profile change requests, leave approvals, and administrative submissions.",
    robots: "noindex, nofollow",
  },
  {
    pattern: "/admin/settings",
    title: `System Settings | ${SITE_NAME}`,
    description:
      "Configure application-wide KSSEM ERP settings, maintenance mode, and platform preferences.",
    robots: "noindex, nofollow",
  },

  // Faculty routes
  {
    pattern: "/faculty",
    title: `Faculty Dashboard | ${SITE_NAME}`,
    description:
      "Access KSSEM faculty tools for managing classes, attendance, internal grades, and student mentoring.",
    robots: "noindex, nofollow",
  },
  {
    pattern: "/faculty/attendance",
    title: `Mark Attendance | ${SITE_NAME}`,
    description:
      "Record, update, and monitor student attendance across assigned courses and sections.",
    robots: "noindex, nofollow",
  },
  {
    pattern: "/faculty/classrooms",
    title: `Faculty Classrooms | ${SITE_NAME}`,
    description:
      "Manage your assigned digital classrooms, course resources, and real-time student chat.",
    robots: "noindex, nofollow",
  },
  {
    pattern: "/faculty/classrooms/:classroomId/students",
    title: `Classroom Roster | ${SITE_NAME}`,
    description:
      "View and manage the student roster and classroom participation for the selected course.",
    robots: "noindex, nofollow",
  },
  {
    pattern: "/faculty/grades",
    title: `Manage Grades | ${SITE_NAME}`,
    description:
      "Enter, review, and publish student internal marks and semester grade records.",
    robots: "noindex, nofollow",
  },
  {
    pattern: "/faculty/students",
    title: `Faculty Students Directory | ${SITE_NAME}`,
    description:
      "Search and inspect student profiles, attendance summaries, and academic performance.",
    robots: "noindex, nofollow",
  },
  {
    pattern: "/faculty/students/:studentId",
    title: `Student Academic Details | ${SITE_NAME}`,
    description:
      "View detailed academic records, attendance history, and profile information for an individual student.",
    robots: "noindex, nofollow",
  },
];

/**
 * Resolves document title, description, robots directive, and Open Graph metadata
 * for the given application pathname.
 */
export function resolveRouteMeta(pathname: string): Omit<RouteMetaConfig, "pattern"> {
  for (const entry of ROUTE_META_LIST) {
    if (matchPath({ path: entry.pattern, end: true }, pathname)) {
      return entry;
    }
  }
  return DEFAULT_ROUTE_META;
}
