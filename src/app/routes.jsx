// Router
import {
  Route,
  Outlet,
  Navigate,
  Routes as RoutesWrapper,
} from "react-router-dom";

// Layouts
import RootLayout from "@/shared/layouts/RootLayout.jsx";

// Guards
import AuthGuard from "@/shared/components/guards/AuthGuard";
import GuestGuard from "@/shared/components/guards/GuestGuard";

// Home page
import HomePage from "@/features/home/pages/HomePage";

// Auth pages
import LoginPage from "@/features/auth/pages/LoginPage";

// Dashboard page
import DashboardPage from "@/features/dashboard/pages/DashboardPage";

// Profile pages
import ProfilePage from "@/features/profile/pages/ProfilePage";
import ProfileEditPage from "@/features/profile/pages/ProfileEditPage";

// Get started pages
import GetStartedPage from "@/features/get-started/pages/GetStartedPage";

// Transactions page
import TransactionsPage from "@/features/transactions/pages/TransactionsPage";

// Dars jadvali (o'z sinfi + Google Sheets'dagi tasdiqlanmagan o'zgarish belgisi)
import MySchedulePage from "@/features/schedule/pages/MySchedulePage";

// Attendance page (o'quvchining o'z davomati)
import MyAttendancePage from "@/features/attendance/pages/MyAttendancePage";

// Market pages
import MarketProductsPage from "@/features/market/pages/MarketProductsPage";
import MarketMyOrdersPage from "@/features/market/pages/MarketMyOrdersPage";
import MarketProductDetailPage from "@/features/market/pages/MarketProductDetailPage";

// Penalties
import MyPenaltiesPage from "@/features/penalties/pages/MyPenaltiesPage";

// Sertifikatlar — o'z rejalari, muddatlari va mavzu progressi
import MyCertificatesPage from "@/features/certificates/pages/MyCertificatesPage";

// Tasks
import MyTasksPage from "@/features/tasks/pages/MyTasksPage";
import TaskDetailPage from "@/features/tasks/pages/TaskDetailPage";

// Game pages
import GamePage from "@/features/games/pages/GamePage";
import GamesPage from "@/features/games/pages/GamesPage";

// Statistics pages
import StatisticsStatsPage from "@/features/statistics/pages/StatisticsStatsPage";
import StatisticsScoreboardPage from "@/features/statistics/pages/StatisticsScoreboardPage";
import StatisticsCoinsPage from "@/features/statistics/pages/StatisticsCoinsPage";
import MarketLayout from "@/features/market/layouts/MarketLayout";
import StatisticsLayout from "@/features/statistics/layouts/StatisticsLayout";

// Tests hub (tabs)
import TestsLayout from "@/features/tests/layouts/TestsLayout";
import AvailableTestsList from "@/features/tests/components/AvailableTestsList";
import MyResultsList from "@/features/tests/components/MyResultsList";
import SeasonsList from "@/features/tests/components/SeasonsList";

// Take test pages
import TakeTestPage from "@/features/tests/pages/TakeTestPage";

// My results pages
import ResultDetailPage from "@/features/tests/pages/ResultDetailPage";

// Season rewards pages
import SeasonRewardsPage from "@/features/tests/pages/SeasonRewardsPage";

// Diagnostika (Testlar markazidagi tab + to'liq ekranli sahifalar)
import DiagnosticsListPage from "@/features/diagnostics/pages/DiagnosticsListPage";
import DiagnosticOverviewPage from "@/features/diagnostics/pages/DiagnosticOverviewPage";
import TakeDiagnosticPage from "@/features/diagnostics/pages/TakeDiagnosticPage";
import DiagnosticResultPage from "@/features/diagnostics/pages/DiagnosticResultPage";
import DiagnosticHistoryPage from "@/features/diagnostics/pages/DiagnosticHistoryPage";

const Routes = () => {
  return (
    <RoutesWrapper>
      {/* Public routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/get-started/:stepNumber?" element={<GetStartedPage />} />

      {/* Guest only routes */}
      <Route element={<GuestGuard />}>
        <Route path="/login" element={<LoginPage />} />
      </Route>

      {/* Protected routes */}
      <Route element={<AuthGuard />}>
        <Route element={<RootLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/profile/edit" element={<ProfileEditPage />} />
          <Route path="/transactions" element={<TransactionsPage />} />
          {/* Moliya bo'limi o'quvchi/ota-onaga YOPIQ (2026-11-17) — eski
              havola yoki xatcho'p bosh sahifaga qaytadi */}
          <Route path="/finance" element={<Navigate to="/dashboard" replace />} />
          <Route path="/schedule" element={<MySchedulePage />} />
          <Route path="/attendance" element={<MyAttendancePage />} />

          {/* Statistics */}
          <Route path="/statistics" element={<StatisticsLayout />}>
            <Route
              index
              element={<Navigate to="/statistics/stats" replace />}
            />
            <Route path="stats" element={<StatisticsStatsPage />} />
            <Route path="scoreboard" element={<StatisticsScoreboardPage />} />
            <Route path="coins" element={<StatisticsCoinsPage />} />
          </Route>

          {/* Penalties */}
          <Route path="/penalties" element={<MyPenaltiesPage />} />

          {/* Sertifikatlarim — muddat va mavzu progressi */}
          <Route path="/certificates" element={<MyCertificatesPage />} />

          {/* Tasks */}
          <Route path="/tasks" element={<MyTasksPage />} />
          <Route path="/tasks/:taskId" element={<TaskDetailPage />} />

          {/* Market */}
          <Route path="/market" element={<MarketLayout />}>
            <Route index element={<MarketProductsPage />} />
            <Route path="orders" element={<MarketMyOrdersPage />} />
            <Route path="products" element={<MarketProductsPage />} />
          </Route>
          <Route
            path="/market/products/:productId"
            element={<MarketProductDetailPage />}
          />

          {/* Games */}
          <Route path="/games" element={<Outlet />}>
            <Route index element={<GamesPage />} />
            <Route path=":gameId" element={<GamePage />} />
          </Route>

          {/* Tests hub (tabs: Testlar / Natijalar / Reyting) */}
          <Route path="/tests" element={<TestsLayout />}>
            <Route index element={<Navigate to="/tests/available" replace />} />
            <Route path="available" element={<AvailableTestsList />} />
            <Route path="diagnostics" element={<DiagnosticsListPage />} />
            <Route path="results" element={<MyResultsList />} />
            <Route path="rating" element={<SeasonsList />} />
          </Route>

          {/* Diagnostika — TO'LIQ EKRAN.
              ⚠️ `TestsLayout` DAN TASHQARIDA: test topshirilayotganda
              tablar va sarlavha diqqatni bo'ladi, adaptiv rejimda esa
              "Testlar" tabiga o'tib ketish urinishni yarim yo'lda
              qoldirardi. */}
          <Route
            path="/diagnostics/take/:attemptId"
            element={<TakeDiagnosticPage />}
          />
          {/* Diagnostika bosh sahifasi — "men qayerda turibman".
              Test boshlash "Diagnostika" tabida qoladi. */}
          <Route path="/diagnostics" element={<DiagnosticOverviewPage />} />
          <Route path="/diagnostics/history" element={<DiagnosticHistoryPage />} />
          <Route
            path="/diagnostics/result/:attemptId"
            element={<DiagnosticResultPage />}
          />

          {/* Take test + detail pages */}
          <Route path="/take-test/:bindingId" element={<TakeTestPage />} />
          <Route path="/my-results/:id" element={<ResultDetailPage />} />
          <Route path="/seasons/:id/rewards" element={<SeasonRewardsPage />} />

          {/* Eski yo'llar -> markaz tablariga yo'naltirish */}
          <Route
            path="/available-tests"
            element={<Navigate to="/tests/available" replace />}
          />
          <Route
            path="/my-results"
            element={<Navigate to="/tests/results" replace />}
          />
          <Route
            path="/seasons"
            element={<Navigate to="/tests/rating" replace />}
          />
        </Route>
      </Route>

      {/* 404 */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </RoutesWrapper>
  );
};

export default Routes;
