import { redirect } from "@tanstack/react-router";

export function redirectDisabledBlog() {
  throw redirect({ to: "/", replace: true, statusCode: 302 });
}