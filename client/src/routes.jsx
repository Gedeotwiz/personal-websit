import React from "react";
import {
  BrowserRouter as Router,
  Routes as Switch,
  Route,
} from "react-router-dom";
import Layout from "@components/UI/layout.jsx";

import Home from "@pages/home.jsx";

function Routes() {
  return (
    <Router>
      <Switch>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
        </Route>
      </Switch>
    </Router>
  );
}

export default Routes;
