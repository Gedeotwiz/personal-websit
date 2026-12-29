import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes as Switch,
} from "react-router-dom";
import Layout from "@components/UI/layout.jsx";
import Home from "@pages/home.jsx";
import Dashboard from "@pages/dashboard.jsx";
import DashboardLayout from "@/components/UI/dashboardLayout";

function Routes() {
  return (
    <Router>
      <Switch>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
        </Route>
        <Route path="/admin" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="blog/*" element={<Dashboard />} />
          <Route path="experiance/*" element={<Dashboard />} />
          <Route
            path="experience/*"
            element={<Navigate to="/admin/experiance" replace />}
          />
          <Route path="projects/*" element={<Dashboard />} />
          <Route path="comments/*" element={<Dashboard />} />
          <Route path="subscribers/*" element={<Dashboard />} />
          <Route path="media/*" element={<Dashboard />} />
          <Route path="certificates/*" element={<Dashboard />} />
        </Route>
      </Switch>
    </Router>
  );
}

export default Routes;
