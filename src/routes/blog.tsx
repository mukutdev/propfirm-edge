import { createFileRoute, Outlet } from "@tanstack/react-router";
import { redirectDisabledBlog } from "@/lib/blog-availability";

export const Route = createFileRoute("/blog")({
  beforeLoad: redirectDisabledBlog,
  component: () => <Outlet />,
});
