import {
  BrowserRouter as Router,
  Routes as Switch,
  Route,
} from "react-router-dom";
import Layout from "@components/UI/layout.jsx";

import Home from "@pages/home.jsx";
import Auth from "./pages/auth";

function Routes() {
  return (
    <Router>
      <Switch>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
        </Route>
        <Route path="login" element={<Auth />} />
        <Route path="signup" element={<Auth />} />
      </Switch>
    </Router>
  );
}

export default Routes;
