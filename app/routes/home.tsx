import type { Route } from "./+types/home";
import Hero from "~/components/home/Hero";
import Category from "~/components/home/Category";
import Feature from "~/components/home/Feature";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <div className="">
      <Hero />
      <Category />
      <Feature />
    </div>
  )
}
