import { Outlet } from "react-router";

export default function AppLayout() {
  return (
    <div>
      <h1>Header</h1>

      <Outlet />
      <div>Footer</div>
    </div>
  );
}
