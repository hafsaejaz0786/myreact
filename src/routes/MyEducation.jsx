import { createFileRoute } from "@tanstack/react-router";
import MyEducation from "../Pages/MyEducation/MyEducation";

export const Route = createFileRoute("/MyEducation")({
  component: MyEducation,
});