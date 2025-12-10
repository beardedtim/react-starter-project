import { Router as BaseRouter, Route, Switch } from "wouter";
import Home from "./pages/Home/Page";

const Router = () => (
  <BaseRouter>
    <Switch>
      <Route path="/" component={Home} />
    </Switch>
  </BaseRouter>
);

export default Router;
