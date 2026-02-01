import Link from "next/link";
import style from "./page.module.css";
import MealsGrid from "@/components/meals/meals-grid";
import { getMeals } from "@/lib/meals";
import { Suspense } from "react";

async function Meals() {
  const meals = await getMeals();

  return <MealsGrid meals={meals} />;
}

export default function MealsPage() {
  return (
    <>
      <header className={style.header}>
        <h1>
          Delicious meals, Created{" "}
          <span className={style.highlight}>by you</span>
        </h1>
        <p>
          Choose your fevorite recipe and cook it yourself. It is easy and fun!
        </p>
        <p className={style.cta}>
          <Link href="/meals/share">Share your fevorite recipe</Link>
        </p>
      </header>
      <main className={style.main}>
        <Suspense fallback={  <h3 className={style.loading}>Fetching Meals...</h3>}>
          <Meals />
        </Suspense>
      </main>
    </>
  );
}
