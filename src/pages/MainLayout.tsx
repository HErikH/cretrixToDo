import { Outlet } from "react-router";
import Card from "../components/card/Card";

function MainLayout() {
  return (
    <div>
      <Outlet />
      <Card />
    </div>
  );
}

export { MainLayout };
